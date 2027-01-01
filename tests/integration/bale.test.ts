import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it, vi } from "vitest";
import { database } from "../../src/server/db";
import { sendBaleMessage } from "../../src/server/bale";
import {
  baleAlertsEnabled,
  deliverBaleNotification,
} from "../../src/server/bale-notifications";

vi.mock("../../src/server/bale", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../src/server/bale")>()),
  baleConfigured: () => true,
  sendBaleMessage: vi.fn(),
}));

const enabled = process.env.RUN_INTEGRATION === "1";
if (
  enabled &&
  !/^rycode_(test|ci)/.test(
    new URL(process.env.DATABASE_URL || "").pathname.slice(1),
  )
)
  throw new Error("Bale tests require a dedicated test database");

describe.skipIf(!enabled)("Bale delivery queue", () => {
  const requestKey = randomUUID();
  afterAll(async () => {
    await database().lead.deleteMany({ where: { requestKey } });
    await database().$disconnect();
  });

  it("claims a job once and resumes at the failed part", async () => {
    const db = database();
    const lead = await db.lead.create({
      data: {
        requestKey,
        receipt: "RY-" + randomUUID(),
        name: "Test",
        sourcePath: "/contact",
        message: "a".repeat(5000),
        baleNotification: { create: {} },
      },
    });
    const send = vi.mocked(sendBaleMessage);
    send.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    const deliver = () => deliverBaleNotification(lead.id);
    await Promise.all([deliver(), deliver()]);
    const where = { leadId: lead.id };
    const job = await db.baleNotification.findUniqueOrThrow({ where });
    expect(job.attempts).toBe(1);
    expect(job.nextPart).toBe(1);
    expect(job.nextAttemptAt.getTime()).toBeGreaterThan(Date.now());
    await deliver();
    expect(send).toHaveBeenCalledTimes(2);
    await db.baleNotification.update({
      where,
      data: { nextAttemptAt: new Date(0) },
    });
    send.mockResolvedValueOnce(true);
    await deliver();
    expect(send).toHaveBeenCalledTimes(3);
    expect(send.mock.calls[2]).toEqual(send.mock.calls[1]);
    expect(await db.baleNotification.findUnique({ where })).toBeNull();
  });

  it("honors the administrator's opt-out", async () => {
    const where = { key: "notifications.bale" };
    await database().siteSetting.create({ data: { ...where, value: "off" } });
    try {
      expect(await baleAlertsEnabled()).toBe(false);
    } finally {
      await database().siteSetting.delete({ where });
    }
  });
});
