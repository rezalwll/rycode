import { ServiceCost } from "./ServiceCost";
import { ServiceHeroCopy } from "./ServiceHeading";
import Image from "next/image";
import { projectCapture } from "@/lib/project-captures";
import { SoftwareCatalog } from "./SoftwareCatalog";
import { DeviceImage } from "@/components/DeviceImage";
import Link from "next/link";
import {
  ArrowUpLeft,
  Blocks,
  Cable,
  ChartNoAxesCombined,
  CodeXml,
  Headset,
  ListChecks,
  MessagesSquare,
  PanelsTopLeft,
  Rocket,
  Route,
  ShieldCheck,
  UserRoundCheck,
  LayoutGrid,
  Monitor,
  Settings2,
  Smartphone,
  Users,
  Workflow,
} from "lucide-react";
import { FaqList, PublicFaq } from "@/components/content/PublicFaq";
import { softwareCost, softwareFaq, softwareProcess } from "./software-copy";
import { SoftwareServiceClosing } from "./SoftwareServiceClosing";
import styles from "./SoftwareServicePage.module.css";

const inquiryHref = "/contact?service=software";
const number = new Intl.NumberFormat("fa");
const serviceShortcuts = [
  {
    id: "web",
    title: "نرم‌افزار تحت وب",
    summary: "پنل‌ها و سامانه‌های آنلاین",
    Icon: Monitor,
  },
  {
    id: "android",
    title: "اپلیکیشن اندروید",
    summary: "برای مشتری‌ها و کارکنان",
    Icon: Smartphone,
  },
  {
    id: "windows",
    title: "نرم‌افزار ویندوز",
    summary: "ابزار دسکتاپ و آفلاین",
    Icon: LayoutGrid,
  },
  {
    id: "automation",
    title: "ابزارهای سفارشی",
    summary: "اتوماسیون و گردش‌کار",
    Icon: Settings2,
  },
] as const;
const needs = [
  {
    art: "orders",
    title: "سفارش‌ها و درخواست‌ها",
    description: "ثبت و پیگیری کارها رو از پیام‌رسان به یک مسیر مشخص بیار.",
    target: "booking",
    link: "رزرو و ثبت سفارش",
  },
  {
    art: "team",
    title: "اطلاعات مشتری و تیم",
    description: "فایل‌های پراکنده رو یک‌جا کن و دسترسی هر کاربر رو مشخص کن.",
    target: "crm",
    link: "مدیریت مشتریان",
  },
  {
    art: "reports",
    title: "کارهای تکراری و گزارش‌ها",
    description: "ورود دوبارهٔ اطلاعات و آماده‌کردن دستی گزارش‌ها رو کمتر کن.",
    target: "automation",
    link: "اتوماسیون کارها",
  },
] as const;
const qualities = [
  [PanelsTopLeft, "رابطی که با کار روزانهٔ کاربران جور باشه"],
  [UserRoundCheck, "دسترسی متناسب با نقش هر کاربر"],
  [Cable, "اتصال سیستم‌ها برای کم‌شدن ورود تکراری اطلاعات"],
  [ChartNoAxesCombined, "گزارش‌هایی که به تصمیم‌گیری کمک کنن"],
  [Blocks, "ساختار آمادهٔ نگهداری و تغییرات بعدی"],
  [ShieldCheck, "امنیت و پشتیبان‌گیری متناسب با اطلاعات پروژه"],
] as const;
const stepIcons = [MessagesSquare, ListChecks, Route, CodeXml, Rocket, Headset];

function Artwork({ name }: { name: string }) {
  return (
    <svg className={styles.art} viewBox="0 0 120 104" aria-hidden="true">
      <use href={`/brand/software-service/art.svg#${name}`} />
    </svg>
  );
}

function InquiryLink({ label }: { label: string }) {
  return (
    <Link data-fill-button className={styles.primary} href={inquiryHref}>
      {label} <ArrowUpLeft size={17} aria-hidden="true" />
    </Link>
  );
}

export function SoftwareServicePage() {
  return (
    <main className={styles.page} dir="rtl" data-software-service-page>
      <header className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <ServiceHeroCopy
              title={
                <>
                  طراحی و توسعه <span>نرم‌افزار اختصاصی</span>
                </>
              }
              lead="بعضی کارها، نرم‌افزار خودشون رو می‌خوان"
              description="از پنل تحت وب تا برنامه ویندوز و اندروید، نرم‌افزار رو بر اساس روش کار تیم و نیاز مشتری‌هات می‌سازیم"
            >
              <InquiryLink label="می‌خوام نرم‌افزارم رو بسازم" />
              <a data-secondary-action href="#software-map">
                چه نرم‌افزارهایی می‌سازیم؟
              </a>
            </ServiceHeroCopy>
          </div>
          <figure className={styles.heroVisual}>
            <DeviceImage
              className={styles.heroPhoto}
              src="/brand/software-service/desktop-workspace.webp"
              alt="مانیتور و میز کار در نور پنجره"
              fill
              unoptimized
              preload
            />
          </figure>
        </div>
        <nav className={styles.heroLinks} aria-label="انواع نرم‌افزار">
          <ul>
            {serviceShortcuts.map(({ id, title, summary, Icon }) => (
              <li key={id}>
                <a href={`#software-${id}`}>
                  <span className={styles.shortcutIcon} aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span>
                    <strong>{title}</strong>
                    <small>{summary}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className={styles.container}>
        <section
          className={styles.needs}
          aria-labelledby="software-needs-title"
        >
          <h2 id="software-needs-title">کدوم بخش از کارت باید راحت‌تر بشه؟</h2>
          <div className={styles.needGrid}>
            {needs.map(({ art, title, description, target, link }) => (
              <article key={art}>
                <Artwork name={art} />
                <h3>{title}</h3>
                <p>{description}</p>
                <a data-secondary-action href={`#software-${target}`}>
                  {link}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.section}
          id="software-map"
          aria-labelledby="software-map-title"
        >
          <header className={styles.sectionHeading}>
            <h2 id="software-map-title">چه نرم‌افزارهایی می‌سازیم؟</h2>
            <p>
              انتخاب بین وب، ویندوز و اندروید به کاربر، محیط کار و امکانات
              موردنیاز بستگی داره.
            </p>
          </header>
          <SoftwareCatalog />
        </section>

        <section
          className={styles.quality}
          aria-labelledby="software-quality-title"
        >
          <div>
            <h2 id="software-quality-title">
              کار کردن با نرم‌افزار باید راحت باشه
            </h2>
            <ul className={styles.qualityList}>
              {qualities.map(([Icon, text]) => (
                <li key={text}>
                  <Icon size={19} aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.workspace}>
            <Image
              className={styles.photo}
              src="/brand/software-service/laptop-and-coffee.webp"
              alt="لپ‌تاپ و فنجان قهوه روی میز چوبی"
              width={1440}
              height={810}
              sizes="(max-width: 760px) 90vw, 460px"
            />
            <Artwork name="shield" />
          </div>
        </section>

        <section
          className={styles.decisions}
          aria-label="انتخاب راه‌حل و نسخه اول"
        >
          <article>
            <Artwork name="choices" />
            <h2>آماده بگیری یا اختصاصی بسازی؟</h2>
            <p>
              اگر یک ابزار آماده نیازت رو پوشش می‌ده، می‌تونه انتخاب مناسبی
              باشه. وقتی فرایند خاصی داری، هر نقش به دسترسی متفاوتی نیاز داره یا
              باید چند سیستم به هم وصل بشن، ساخت اختصاصی ارزش بررسی داره.
            </p>
          </article>
          <article>
            <Artwork name="release" />
            <h2>از نسخه‌ای شروع کن که بشه باهاش کار کرد</h2>
            <p>
              برای مدیریت سفارش، نسخهٔ اول می‌تونه ثبت سفارش، پیگیری و گزارش‌گیری
              رو پوشش بده. وقتی تیم باهاش کار کرد، بر اساس نیاز واقعی پنل مشتری،
              اتصال به حسابداری یا اعلان‌ها رو اضافه می‌کنیم.
            </p>
          </article>
        </section>

        <section
          className={styles.section}
          id="software-process"
          aria-labelledby="software-process-title"
        >
          <header className={styles.sectionHeading}>
            <h2 id="software-process-title">از ایده تا راه‌اندازی</h2>
            <p>برای شروع، توضیح کار فعلی و چیزی که می‌خوای بهتر بشه کافیه.</p>
          </header>
          <ol className={styles.timeline}>
            {softwareProcess.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <li key={step.title}>
                  <span className={styles.marker} aria-hidden>
                    <Icon size={24} />
                    <span>{number.format(index + 1)}</span>
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          className={styles.examples}
          aria-labelledby="software-examples-title"
        >
          <div className={styles.portfolio}>
            <DeviceImage
              className={styles.photo}
              src="/brand/software-service/phone-and-notebook.webp"
              alt="نمای موبایل پروژهٔ آگنیا روی گوشی کنار دفترچه"
              width={1440}
              height={810}
              sizes="(max-width: 760px) 76vw, 380px"
            />
            <Image
              className={styles.projectPreview}
              src={projectCapture("agnia")}
              alt="نمای دسکتاپ پروژهٔ آگنیا"
              width={1440}
              height={875}
              sizes="(max-width: 760px) 45vw, 245px"
            />
          </div>
          <div className={styles.examplesCopy}>
            <h2 id="software-examples-title">پروژه‌های رایکد رو ببین</h2>
            <p>
              برای آشنایی با طراحی رابط کاربری، نمای دسکتاپ و موبایل پروژه‌ها رو
              کنار هم ببین و ویدیوی هر پروژه رو تماشا کن.
            </p>
            <Link data-fill-button className={styles.primary} href="/work">
              دیدن پروژه‌ها <ArrowUpLeft size={17} aria-hidden />
            </Link>
          </div>
        </section>

        <ServiceCost
          id="software-cost"
          copy={softwareCost}
          icons={[LayoutGrid, Users, Workflow]}
          href={`${inquiryHref}#project-inquiry`}
        />

        <PublicFaq
          className={styles.faq}
          titleId="software-faq-title"
          title="پرسش‌های متداول"
        >
          <FaqList
            name="software-questions"
            items={softwareFaq.map((item) => ({
              question: item.question,
              answer: (
                <>
                  {item.answer}
                  {item.href && (
                    <>
                      {" "}
                      <Link href={item.href}>{item.link}</Link>
                    </>
                  )}
                </>
              ),
            }))}
          />
        </PublicFaq>
      </div>
      <SoftwareServiceClosing inquiryHref={inquiryHref} />
    </main>
  );
}
