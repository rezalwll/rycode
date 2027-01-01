import { afterEach, expect, it, vi } from "vitest";
import { baleConfigured, baleMessages } from "../../src/server/bale";

const lead = {
  id: "sample",
  receipt: "RY-ABC123",
  name: "مشتری آزمایشی",
  phone: "00000000000",
  email: "test@example.com",
  service: "build",
  locale: "fa",
  sourcePath: "/contact",
  createdAt: new Date("2026-01-01T10:00:00Z"),
  message: "درخواست نمونه",
  attribution: {
    source: "google",
    landing: "/services",
    campaign: "winter",
    creative: "blue",
    browser: "safari",
    platform: "ios",
    device: "mobile",
    viewport: "compact",
  },
};

afterEach(() => vi.unstubAllEnvs());

it("requires a token and a positive numeric private chat ID", () => {
  vi.stubEnv("BALE_BOT_TOKEN", "1:example");
  for (const id of ["", "@example", "-123", "0"]) {
    vi.stubEnv("BALE_CHAT_ID", id);
    expect(baleConfigured()).toBe(false);
  }
  vi.stubEnv("BALE_CHAT_ID", "123");
  expect(baleConfigured()).toBe(true);
  vi.stubEnv("BALE_BOT_TOKEN", "");
  expect(baleConfigured()).toBe(false);
});

it("includes the full inquiry and recorded attribution in an alert", () => {
  vi.stubEnv("SITE_URL", "https://example.com");
  const [text] = baleMessages(lead);
  for (const value of [
    lead.name,
    lead.phone,
    lead.email,
    lead.receipt,
    lead.message,
    lead.sourcePath,
    "فارسی",
    "طراحی سایت",
    "زمان تهران",
    ...Object.values(lead.attribution),
    "https://example.com/admin/leads?request=sample",
  ])
    expect(text).toContain(value);
});

it("splits long submissions without losing text or separating emoji pairs", () => {
  vi.stubEnv("SITE_URL", "http://localhost:3014");
  const message = "🌍".repeat(2500);
  const parts = baleMessages({ ...lead, message, attribution: null });
  expect(parts.length).toBeGreaterThan(1);
  const text = parts
    .map((part, i) => {
      expect(part.length).toBeLessThanOrEqual(4096);
      expect(part).toContain(
        lead.receipt + " · " + (i + 1) + "/" + parts.length,
      );
      expect(Buffer.from(part).toString()).toBe(part);
      return part.slice(part.indexOf("\n") + 1);
    })
    .join("");
  expect(text.endsWith(message)).toBe(true);
  expect(text).not.toContain("localhost");
});
