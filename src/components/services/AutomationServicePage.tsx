import Image from "next/image";
import {
  BellRing,
  Bot,
  Braces,
  ClipboardCheck,
  Link2,
  ListChecks,
  MessagesSquare,
  PackageOpen,
  Rocket,
  ShieldCheck,
  TestTubeDiagonal,
  Workflow,
} from "lucide-react";
import { PublicFaq } from "@/components/content/PublicFaq";
import { ContactForm, FormField, FormSubmit } from "@/components/ContactForm";
import { automationServiceId } from "@/lib/service-routes";
import { ServiceCost } from "./ServiceCost";
import { ServiceHeroCopy } from "./ServiceHeading";
import {
  AutomationCatalog,
  AutomationDemo,
  AutomationQuestions,
} from "./AutomationInteractions";
import { automationCost, automationProcess } from "./automation-copy";
import styles from "./AutomationServicePage.module.css";

const stepIcons = [
  MessagesSquare,
  ListChecks,
  ClipboardCheck,
  Braces,
  TestTubeDiagonal,
  Rocket,
];

const decisions = [
  [
    "ربات تلگرام یا پنل وب؟",
    "برای ثبت و پیگیری سریع، ربات تلگرام مناسبه. برای کار با جدول‌ها، گزارش‌ها و مدیریت دسترسی اعضای تیم، پنل وب انتخاب بهتریه.",
    Bot,
  ],
  [
    "ابزار آماده یا اختصاصی؟",
    "اول ابزارهای آماده رو بررسی می‌کنیم. اگه کارت مراحل خاصی داره یا باید به نرم‌افزار داخلی وصل بشه، می‌تونیم ابزار اختصاصی بسازیم.",
    PackageOpen,
  ],
  [
    "چه دسترسی‌هایی لازمه؟",
    "مشخص می‌کنیم هر ابزار به چه اطلاعاتی نیاز داره و کجا باید منتظر تأییدت بمونه. برای خطاها هم می‌تونیم گزارش و هشدار تعریف کنیم.",
    ShieldCheck,
  ],
] as const;

const processNumber = new Intl.NumberFormat("fa-IR", {
  minimumIntegerDigits: 2,
});

export function AutomationServicePage() {
  return (
    <main className={styles.page} data-automation-page dir="rtl">
      <header className={styles.hero}>
        <ServiceHeroCopy
          title={
            <>
              ربات‌ها و <span>خودکارسازی کارها</span>
            </>
          }
          lead="یک بار ثبت کن، بقیهٔ کارها با ربات"
          description="مثلاً مشتری توی ربات تلگرام سفارش می‌ده، فاکتور توی حسابداری ثبت می‌شه، موجودی انبار تغییر می‌کنه و پیامک تأیید به مشتری می‌رسه."
        >
          <a href="#automation-inquiry" data-fill-button>
            درخواست بررسی
          </a>
          <a href="#automation-services" data-secondary-action>
            دیدن امکانات
          </a>
        </ServiceHeroCopy>
        <Image
          className={styles.heroArt}
          src="/brand/automation-service/delivery.webp"
          width={1440}
          height={960}
          alt=""
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 520px) 90vw, (max-width: 860px) 460px, (max-width: 1200px) 48vw, 560px"
        />
      </header>

      <section
        id="automation-examples"
        className={styles.section}
        aria-labelledby="automation-examples-title"
      >
        <AutomationDemo />
      </section>

      <section
        id="automation-services"
        className={styles.section}
        aria-labelledby="automation-services-title"
      >
        <header className={styles.heading}>
          <h2 id="automation-services-title">
            چه کارهایی رو می‌تونیم خودکار کنیم؟
          </h2>
          <p>
            یک خدمت رو انتخاب کن تا امکاناتش و نمونهٔ ورودی و خروجی رو ببینی.
          </p>
        </header>
        <AutomationCatalog />
      </section>

      <section
        id="automation-process"
        className={styles.section}
        aria-labelledby="automation-process-title"
      >
        <header className={styles.heading}>
          <h2 id="automation-process-title">از شناخت کار تا راه‌اندازی</h2>
          <p>از کاری شروع می‌کنیم که بیشتر وقتت رو می‌گیره.</p>
        </header>
        <ol className={styles.steps} role="list">
          {automationProcess.map(([title, description], index) => {
            const Icon = stepIcons[index];
            return (
              <li key={title}>
                <span className={styles.marker} aria-hidden="true">
                  <Icon size={24} />
                  <span>{processNumber.format(index + 1)}</span>
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            );
          })}
        </ol>
        <div className={styles.decisions}>
          {decisions.map(([title, description, Icon]) => (
            <article key={title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <ServiceCost
        id="automation-cost"
        className={styles.cost}
        copy={automationCost}
        icons={[Workflow, Link2, BellRing]}
        href="#automation-inquiry"
      />

      <PublicFaq
        className={styles.section}
        id="automation-questions"
        titleId="automation-questions-title"
        title="سوال‌های متداول"
      >
        <AutomationQuestions />
      </PublicFaq>

      <section
        id="automation-inquiry"
        className={`${styles.section} ${styles.inquiry}`}
        aria-labelledby="automation-inquiry-title"
        data-closing-banner="form"
      >
        <header className={styles.inquiryIntro}>
          <Image
            src="/brand/automation-service/inquiry.webp"
            alt=""
            width={840}
            height={560}
            sizes="(max-width: 860px) 150px, 290px"
          />
          <h2 id="automation-inquiry-title">کدوم کار رو می‌خوای خودکار کنی؟</h2>
          <p>
            بگو الان این کار رو چطور انجام می‌دی و چه نتیجه‌ای می‌خوای. برای
            بررسی راه‌حل و برآورد زمان باهات تماس می‌گیریم.
          </p>
        </header>
        <ContactForm
          className={styles.form}
          aria-labelledby="automation-inquiry-title"
          messageContext={{ field: "Collaboration", label: "نوع همکاری" }}
        >
          <input type="hidden" name="Service" value={automationServiceId} />
          <label className={styles.projectField}>
            توضیح پروژه
            <FormField
              as="textarea"
              name="Message"
              placeholder="مثلاً می‌خوام سفارش‌های فروشگاه خودکار در حسابداری ثبت بشن"
              rows={3}
              required
              minLength={10}
              maxLength={3000}
            />
          </label>
          <label>
            نام شما
            <FormField
              as="input"
              name="Name"
              autoComplete="name"
              required
              maxLength={160}
            />
          </label>
          <label>
            شماره تماس
            <FormField
              as="input"
              name="Phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={40}
            />
          </label>
          <label>
            نوع همکاری
            <FormField as="select" name="Collaboration">
              <option value="پروژه‌ای">پروژه‌ای</option>
              <option value="مستمر">مستمر</option>
              <option value="نیاز به مشاوره">نیاز به مشاوره</option>
            </FormField>
          </label>
          <FormSubmit type="submit">ارسال درخواست</FormSubmit>
        </ContactForm>
      </section>
    </main>
  );
}
