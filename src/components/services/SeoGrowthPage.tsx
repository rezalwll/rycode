import { ServiceCost } from "./ServiceCost";
import { ServiceHeroCopy } from "./ServiceHeading";
import Image from "next/image";
import { DeviceImage } from "@/components/DeviceImage";
import Link from "next/link";
import { BrandBanner } from "@/components/content/BrandBanner";
import {
  ArrowUpLeft,
  ArrowLeft,
  ChartSpline,
  ClipboardList,
  FilePenLine,
  FileSearch,
  Gauge,
  MapPin,
  MessagesSquare,
  RefreshCcw,
  Route,
  ShoppingBag,
  TextSearch,
  Wrench,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Check,
  CircleHelp,
  Clock3,
  Handshake,
  Search,
} from "lucide-react";
import { ServicePicker } from "./ServicePicker";
import picker from "./ServicePicker.module.css";
import { FaqList, PublicFaq } from "@/components/content/PublicFaq";
import type { ReactNode } from "react";
import { seoCost, seoGrowthCopy as copy } from "./seo-growth-copy";
import styles from "./SeoGrowthPage.module.css";

const inquiryHref = "/contact?service=grow";
const formatNumber = new Intl.NumberFormat("fa", { minimumIntegerDigits: 2 });
const serviceChoices = {
  audit: [FileSearch, "عیب‌یابی سئو"],
  keywords: [TextSearch, "کلمات کلیدی"],
  technical: [Gauge, "سئو تکنیکال"],
  content: [FilePenLine, "صفحات و محتوا"],
  ecommerce: [ShoppingBag, "سئو فروشگاه"],
  local: [MapPin, "سئو محلی"],
  migration: [Route, "انتقال سایت"],
  ongoing: [RefreshCcw, "بهبود مستمر"],
} as const;
const stepIcons = [MessagesSquare, Search, ClipboardList, Wrench, ChartSpline];

const pageLinks = [
  ["growth-diagnosis", "بررسی سایت", Search],
  ["growth-services", "خدمات سئو", ChartNoAxesColumnIncreasing],
  ["growth-process", "مراحل همکاری", Handshake],
  ["growth-pricing", "هزینه و زمان", CalendarDays],
  ["growth-faq", "پرسش‌های متداول", CircleHelp],
] as const;

function InquiryLink({ children }: { children: ReactNode }) {
  return (
    <Link data-fill-button className={styles.primary} href={inquiryHref}>
      {children}
      <ArrowUpLeft size={17} aria-hidden="true" />
    </Link>
  );
}

export function SeoGrowthPage() {
  return (
    <main className={styles.page} dir="rtl" data-seo-growth-page>
      <div className={styles.intro}>
        <header className={styles.hero} id="growth-overview">
          <div className={styles.heroCopy}>
            <ServiceHeroCopy
              title={<>سئو و <span>رشد سایت</span></>}
              lead="سایتت رو ساختی حالا وقتشه دیده بشه"
              description="سایتت رو بررسی می‌کنیم، موانع رشد رو پیدا می‌کنیم و کمک می‌کنیم مخاطب درست از جست‌وجو به صفحه درست برسه"
            >
              <InquiryLink>درخواست بررسی سئو</InquiryLink>
              <a data-secondary-action href="#growth-services">
                دیدن خدمات سئو
              </a>
            </ServiceHeroCopy>
          </div>
          <div className={styles.heroImage}>
            <DeviceImage
              src="/brand/seo-growth/search-analysis.webp"
              alt="سایت رشدآهنگ روی لپ‌تاپ کنار نقشه صفحات سایت"
              fill
              unoptimized
              preload
            />
          </div>
        </header>

        <nav className={styles.jumpLinks} aria-label="بخش‌های صفحه">
          <ul>
            {pageLinks.map(([id, label, Icon]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.container}>
        <section
          className={styles.diagnosis}
          id="growth-diagnosis"
          aria-labelledby="growth-diagnosis-title"
        >
          <div className={styles.diagnosisCopy}>
            <h2 id="growth-diagnosis-title">چرا سایتت دیده نمی‌شه؟</h2>
            <p>
              با بررسی وضعیت فعلی معلوم می‌شه اول باید سراغ مشکل فنی بریم، محتوا
              رو بهتر کنیم یا روی ورودی‌ها کار کنیم
            </p>
          </div>
          <ul className={styles.signals}>
            {copy.diagnosis.map(({ text, link, service }) => (
              <li key={service}>
                <a href={`#growth-${service}`}>
                  <svg
                    className={styles.signalArt}
                    viewBox="0 0 140 116"
                    aria-hidden="true"
                  >
                    <use href={`/brand/seo-growth/signals.svg#${service}`} />
                  </svg>
                  <strong>{text}</strong>
                  <span>
                    {link}
                    <ArrowLeft size={17} aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section
          className={styles.services}
          id="growth-services"
          aria-labelledby="growth-services-title"
        >
          <div className={styles.servicesIntro}>
            <div>
              <h2 id="growth-services-title">برای رشد سایت چه کار می‌کنیم؟</h2>
              <p>
                بسته به وضعیت سایت، می‌تونیم از یک بررسی کوتاه، اصلاح چند صفحه
                یا یک برنامه مستمر شروع کنیم
              </p>
            </div>
            <InquiryLink>می‌خوام سایتم بررسی بشه</InquiryLink>
          </div>
          <ServicePicker
            legend="خدمات سئو"
            anchorPrefix="growth-"
            items={copy.services.map((service) => {
              const [Icon, shortLabel] = serviceChoices[service.id];
              return {
                id: service.id,
                title: service.title,
                label: service.title,
                shortLabel,
                icon: <Icon size={20} aria-hidden />,
                preview: (
                  <svg
                    className={styles.preview}
                    viewBox="0 0 400 160"
                    aria-hidden="true"
                  >
                    <use
                      href={`/brand/seo-growth/services.svg#${service.id}`}
                    />
                  </svg>
                ),
                summary: <p>{service.summary}</p>,
                details: (
                  <ul className={picker.features}>
                    {service.tasks.map((task) => (
                      <li key={task}>
                        <span>
                          <Check size={15} strokeWidth={2.5} aria-hidden />
                        </span>
                        {task}
                      </li>
                    ))}
                  </ul>
                ),
              };
            })}
          />
        </section>

        <section
          className={styles.process}
          id="growth-process"
          aria-labelledby="growth-process-title"
        >
          <div className={styles.processCover}>
            <div>
              <h2 id="growth-process-title">روند همکاری</h2>
              <p>از شناخت سایت تا گزارش تغییرات</p>
            </div>
            {/* Office photograph from the Dayframe Framer template. */}
            <div className={styles.processImage}>
              <Image
                src="/brand/seo-growth/planning-session.webp"
                alt=""
                fill
                sizes="(max-width: 760px) 90vw, (max-width: 1200px) 42vw, 460px"
              />
            </div>
          </div>
          <ol className={styles.timeline}>
            {copy.process.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <li key={step.title}>
                  <span className={styles.marker} aria-hidden="true">
                    <Icon size={24} />
                    <span>{formatNumber.format(index + 1)}</span>
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <ServiceCost
          id="growth-pricing"
          copy={seoCost}
          icons={[Search, ChartNoAxesColumnIncreasing, Clock3]}
          href={`${inquiryHref}#project-inquiry`}
        />

        <PublicFaq
          className={styles.faq}
          id="growth-faq"
          titleId="growth-faq-title"
          title="پرسش‌های متداول"
        >
          <FaqList
            name="growth-questions"
            items={copy.faq.map(({ title, answer }) => ({
              question: title,
              answer,
            }))}
          />
        </PublicFaq>

        <BrandBanner
          id="growth-contact"
          title="بیا ببینیم از کجا شروع کنیم"
          description="آدرس سایتت رو بفرست و بگو دوست داری چه چیزی بهتر بشه"
        >
          <div className={styles.actions}>
            <InquiryLink>درخواست بررسی سئو</InquiryLink>
            <Link data-secondary-action href="/services">
              همه خدمات
            </Link>
          </div>
        </BrandBanner>
      </div>
    </main>
  );
}
