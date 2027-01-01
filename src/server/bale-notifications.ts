import { baleConfigured, baleMessages, sendBaleMessage } from "./bale";
import { database, databaseConfigured } from "./db";
import { writeOperationalLog } from "./operational-log";

const retryMinutes = [1, 5, 15, 60, 240, 720];

function log(code: string, level: "info" | "warning" | "error") {
  return writeOperationalLog({ area: "form", path: "/api/leads", code, level });
}

export async function baleAlertsEnabled() {
  if (!baleConfigured()) return false;
  const setting = await database().siteSetting.findUnique({
    where: { key: "notifications.bale" },
  });
  return setting?.value !== "off";
}

// Each lead owns one job. A lease protects against concurrent requests, other
// replicas and the periodic retry worker, and expires if this process exits.
export async function deliverBaleNotification(leadId: string) {
  if (!baleConfigured()) return;
  const jobs = database().baleNotification;
  try {
    const claimed = await jobs.updateMany({
      where: { leadId, nextAttemptAt: { lte: new Date() } },
      data: {
        nextAttemptAt: new Date(Date.now() + 120_000),
        attempts: { increment: 1 },
      },
    });
    if (!claimed.count) return;
    const job = await jobs.findUnique({
      where: { leadId },
      include: { lead: true },
    });
    if (!job) return;
    const where = { leadId, attempts: job.attempts };
    if (!(await baleAlertsEnabled())) {
      await jobs.deleteMany({ where });
      return;
    }

    const parts = baleMessages(job.lead);
    for (let i = job.nextPart; i < parts.length; i++) {
      if (!(await sendBaleMessage(parts[i]))) {
        const minutes = retryMinutes[job.attempts - 1];
        if (minutes === undefined) {
          await jobs.deleteMany({ where });
          await log("bale-delivery-failed", "error");
        } else {
          await jobs.updateMany({
            where,
            data: { nextAttemptAt: new Date(Date.now() + minutes * 60_000) },
          });
          await log("bale-retry", "warning");
        }
        return;
      }
      if (i + 1 < parts.length) {
        const saved = await jobs.updateMany({
          where,
          data: { nextPart: i + 1 },
        });
        if (!saved.count) return;
      }
    }
    await jobs.deleteMany({ where });
    await log("bale-sent", "info");
  } catch {
    // Neither customer details nor token-bearing URLs belong in logs.
    await log("bale-worker", "error");
  }
}

export function startBaleWorker() {
  if (!databaseConfigured() || !baleConfigured()) return;
  const state = globalThis as typeof globalThis & {
    rycodeBaleTimer?: NodeJS.Timeout;
  };
  if (state.rycodeBaleTimer) return;
  let busy = false;
  const poll = async () => {
    if (busy) return;
    busy = true;
    try {
      const due = await database().baleNotification.findMany({
        where: { nextAttemptAt: { lte: new Date() } },
        orderBy: { nextAttemptAt: "asc" },
        select: { leadId: true },
        take: 10,
      });
      for (const { leadId } of due) await deliverBaleNotification(leadId);
    } catch {
      await log("bale-poll", "error");
    } finally {
      busy = false;
    }
  };
  state.rycodeBaleTimer = setInterval(poll, 30_000);
  state.rycodeBaleTimer.unref();
}
