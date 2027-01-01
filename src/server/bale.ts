import { request } from "node:https";
import type { Lead } from "@/generated/prisma/client";
import { analyticsContext } from "@/lib/insights";
import { siteUrl } from "@/lib/seo";
import { services } from "@/content/services";

export function baleConfigured() {
  return (
    /^\d+:[a-zA-Z0-9_-]+$/.test(process.env.BALE_BOT_TOKEN ?? "") &&
    /^[1-9]\d*$/.test(process.env.BALE_CHAT_ID ?? "")
  );
}

type Inquiry = Pick<
  Lead,
  | "id"
  | "receipt"
  | "createdAt"
  | "name"
  | "phone"
  | "email"
  | "service"
  | "message"
  | "locale"
  | "sourcePath"
  | "attribution"
>;

const tehran = new Intl.DateTimeFormat("fa-IR", {
  timeZone: "Asia/Tehran",
  dateStyle: "medium",
  timeStyle: "short",
});

export function baleMessages(lead: Inquiry) {
  const service = services.find((item) => item.id === lead.service);
  const attribution = analyticsContext.safeParse(lead.attribution);
  const context = attribution.success ? attribution.data : null;
  const origin = siteUrl();
  const lines = [
    "🔔 درخواست جدید رایکد",
    `کد پیگیری: ${lead.receipt}`,
    `زمان تهران: ${tehran.format(lead.createdAt)}`,
    `نام: ${lead.name}`,
    `تلفن: ${lead.phone || "ثبت نشده"}`,
    `ایمیل: ${lead.email || "ثبت نشده"}`,
    `خدمت: ${service?.title.fa || lead.service || "انتخاب نشده"}`,
    `صفحه ثبت: ${lead.sourcePath}`,
    `زبان: ${lead.locale === "fa" ? "فارسی" : "انگلیسی"}`,
  ];
  if (context) {
    const labels = {
      source: "منبع ورود",
      landing: "صفحه ورود",
      campaign: "کمپین",
      creative: "محتوای تبلیغ",
      device: "دستگاه",
      platform: "سیستم عامل",
      browser: "مرورگر",
      viewport: "اندازه صفحه",
    };
    for (const key of Object.keys(labels) as (keyof typeof labels)[]) {
      const value = context[key];
      if (value && value !== "unknown") lines.push(`${labels[key]}: ${value}`);
    }
  }
  if (origin.startsWith("https://"))
    lines.push(`مشاهده در پنل: ${origin}/admin/leads?request=${lead.id}`);
  lines.push("", "پیام مشتری", lead.message);

  // Break disguised Markdown links and keep each part below Bale's 4096 limit.
  let text = lines.join("\n").replaceAll("](", "]\u200b(");
  const parts: string[] = [];
  while (text.length > 3900) {
    let cut = text.lastIndexOf("\n", 3899) + 1;
    if (cut < 2200) cut = 3900;
    if (/[\uD800-\uDBFF]/.test(text[cut - 1])) cut--;
    parts.push(text.slice(0, cut));
    text = text.slice(cut);
  }
  parts.push(text);
  return parts.length === 1
    ? parts
    : parts.map(
        (part, i) => `${lead.receipt} · ${i + 1}/${parts.length}\n${part}`,
      );
}

// Use a direct HTTPS request so Next's fetch traces never include the bot URL.
export async function sendBaleMessage(text: string): Promise<boolean> {
  if (!baleConfigured()) return false;
  return new Promise((resolve) => {
    const req = request(
      {
        hostname: "tapi.bale.ai",
        path: `/bot${process.env.BALE_BOT_TOKEN}/sendMessage`,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
      },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          body += chunk;
        });
        res.on("error", () => resolve(false));
        res.on("end", () => {
          try {
            resolve(res.statusCode === 200 && JSON.parse(body).ok === true);
          } catch {
            resolve(false);
          }
        });
      },
    );
    req.on("error", () => resolve(false));
    req.end(JSON.stringify({ chat_id: process.env.BALE_CHAT_ID, text }));
  });
}
