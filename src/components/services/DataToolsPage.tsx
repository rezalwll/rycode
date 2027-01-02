import { ServiceCost } from "./ServiceCost";
import { ServiceHeroCopy } from "./ServiceHeading";
import Image from "next/image";
import { DeviceImage } from "@/components/DeviceImage";
import Link from "next/link";
import {
  ArrowUpLeft,
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  Files,
  FileSearch,
  FlaskConical,
  FunctionSquare,
  History,
  MessagesSquare,
  PackageCheck,
  SlidersHorizontal,
  FileSpreadsheet,
  Layers3,
  ShieldCheck,
} from "lucide-react";
import { FaqList, PublicFaq } from "@/components/content/PublicFaq";
import { dataServiceId } from "@/lib/service-routes";
import { DataReportDemo } from "./DataReportDemo";
import { DataCatalog } from "./DataCatalog";
import {
  dataCost,
  dataFaq,
  dataProcess,
  toolsComparison,
} from "./data-tools-copy";
import styles from "./DataToolsPage.module.css";

const inquiryHref = `/contact?service=${dataServiceId}`;
const formatNumber = new Intl.NumberFormat("fa-IR", {
  minimumIntegerDigits: 2,
});
const samples = ["custom-excel", "dashboards", "business-tools"];
const stepIcons = [
  MessagesSquare,
  FileSearch,
  SlidersHorizontal,
  ClipboardList,
  FlaskConical,
  PackageCheck,
];
const commonProblems = [
  [
    History,
    "گزارش تکراری",
    "هر هفته چند فایل رو باز می‌کنی تا همون گزارش قبلی رو دوباره بسازی",
  ],
  [
    Files,
    "اطلاعات پراکنده",
    "فروش، مشتری‌ها و هزینه‌ها هرکدوم توی یک فایل یا نرم‌افزار دیگه‌ان",
  ],
  [
    FunctionSquare,
    "فایل سخت‌ویرایش",
    "با تغییر یک فرمول، نتیجهٔ شیت دیگه‌ای هم به هم می‌ریزه",
  ],
] as const;

export function DataToolsPage() {
  return (
    <main className={styles.page} dir="rtl" data-data-tools>
      <header className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <ServiceHeroCopy
              title={
                <>
                  اکسل، داده و <span>ابزارهای کاری</span>
                </>
              }
              lead="داده وقتی ارزش دارد که بتوانی با آن تصمیم بگیری"
              description="فایل‌هات رو مرتب می‌کنیم، گزارش‌های وقت‌گیر رو ساده‌تر می‌کنیم و ابزارهایی می‌سازیم که هر روز به کارت بیان"
            >
              <Link href={inquiryHref} data-fill-button>
                می‌خوام کار با اطلاعاتم راحت‌تر بشه{" "}
                <ArrowUpLeft size={17} aria-hidden="true" />
              </Link>
              <a href="#data-services" data-secondary-action>
                ببین چه ابزارهایی می‌سازیم
              </a>
            </ServiceHeroCopy>
          </div>
          <div className={styles.heroArt}>
            <DeviceImage
              contain
              src="/brand/data-tools/excel-workspace.webp"
              alt="سایت پولیوا روی لپ‌تاپ کنار نمودارهای گزارش"
              fill
              sizes="(max-width: 760px) min(calc(100vw - 40px), 288px), 416px"
              preload
            />
          </div>
        </div>
        <div className={styles.frame}>
          <DataReportDemo />
        </div>
      </header>

      <div className={styles.frame}>
        <section
          className={`${styles.section} ${styles.problems}`}
          id="data-problems"
          aria-labelledby="data-problems-title"
        >
          <div className={styles.heading}>
            <h2 id="data-problems-title">
              هنوز همه‌چیز رو با <span>چند فایل اکسل</span> جلو می‌بری؟
            </h2>
            <p>
              وقتی اطلاعات بین چند فایل و چند نفر پخش می‌شه، حتی جواب یک سؤال
              ساده وقت می‌گیره. گاهی با اصلاح همین فایل‌ها می‌تونی کار رو
              راحت‌تر کنی.
            </p>
          </div>
          <Image
            src="/brand/data-tools/file-review.webp"
            className={styles.reviewArt}
            alt=""
            width={1402}
            height={1122}
            sizes="(max-width: 760px) 234px, (max-width: 1200px) 38vw, 410px"
          />
          <div className={styles.problemList}>
            {commonProblems.map(([Icon, title, summary]) => (
              <article key={title}>
                <span className={styles.symbol}>
                  <Icon size={22} aria-hidden />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </div>
              </article>
            ))}
            <Link href={inquiryHref} data-fill-button>
              می‌خوام فایل‌هام بررسی بشن
            </Link>
          </div>
        </section>

        <section
          className={styles.section}
          id="data-services"
          aria-labelledby="data-services-title"
        >
          <div className={styles.heading}>
            <h2 id="data-services-title">چه ابزارهایی می‌سازیم؟</h2>
            <p>
              از یک شیت برای ثبت سفارش تا گزارشی که اطلاعات فروشگاه و حسابداری
              رو کنار هم میاره
            </p>
          </div>
          <DataCatalog inquiryHref={inquiryHref} />
        </section>

        <section
          className={styles.section}
          id="data-compare"
          aria-labelledby="data-compare-title"
        >
          <div className={styles.heading}>
            <h2 id="data-compare-title">اکسل، داشبورد یا ابزار اختصاصی؟</h2>
            <p>
              انتخاب به حجم و حساسیت اطلاعات، تعداد کاربران و نیاز به دسترسی
              هم‌زمان بستگی داره.
            </p>
          </div>
          <div className={styles.compareGrid}>
            {toolsComparison.map(([title, text, example], index) => (
              <article key={title}>
                <div className={styles.toolArt} aria-hidden>
                  <div className={styles.window}>
                    {index === 0 && (
                      <div className={styles.sheet}>
                        <span />
                      </div>
                    )}
                    {index === 1 && (
                      <div className={styles.graph}>
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                    {index === 2 && (
                      <div className={styles.board}>
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                  </div>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <p>{example}</p>
                <a
                  href={`#${samples[index]}`}
                  data-secondary-action
                  aria-label={`دیدن نمونهٔ ${title}`}
                >
                  دیدن نمونه
                </a>
              </article>
            ))}
          </div>
          <Link href={inquiryHref} data-fill-button>
            نمی‌دونم اکسل بهتره یا نرم‌افزار
          </Link>
        </section>

        <section
          className={styles.section}
          id="data-process"
          aria-labelledby="data-process-title"
        >
          <div className={styles.heading}>
            <h2 id="data-process-title">از کجا شروع می‌کنیم؟</h2>
            <p>
              کافیه بگی کار الان چطور انجام می‌شه و دوست داری چه خروجی‌ای بگیری.
            </p>
          </div>
          <ol className={styles.process} role="list">
            {dataProcess.map(([title, text], index) => {
              const Icon = stepIcons[index];
              return (
                <li key={title}>
                  <span className={styles.marker} aria-hidden>
                    <Icon size={24} />
                    <span>{formatNumber.format(index + 1)}</span>
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              );
            })}
          </ol>
          <aside
            className={styles.privacy}
            aria-labelledby="data-privacy-title"
          >
            <ShieldCheck size={36} aria-hidden />
            <div>
              <h3 id="data-privacy-title">
                برای بررسی اولیه، فایل بدون اطلاعات حساس کافیه
              </h3>
              <p>
                شمارهٔ مشتری‌ها یا فایل مالی اصلی رو در فرم عمومی نفرست. برای
                دسترسی به داده‌ها، کار روی نسخهٔ کپی و تحویل فایل باهات هماهنگ
                می‌کنیم.
              </p>
            </div>
          </aside>
        </section>

        <ServiceCost
          id="data-pricing"
          copy={dataCost}
          icons={[FileSpreadsheet, ChartNoAxesColumnIncreasing, Layers3]}
          href={`${inquiryHref}#project-inquiry`}
        />

        <PublicFaq
          className={styles.section}
          id="data-faq"
          titleId="data-faq-title"
          title="پرسش‌های متداول"
        >
          <FaqList name="data-tools-faq" items={dataFaq} />
        </PublicFaq>
        <section
          className={styles.closing}
          aria-labelledby="data-closing-title"
          data-action-banner="quiet"
          data-closing-banner="standard"
        >
          <div className={styles.closingCopy}>
            <h2 id="data-closing-title">بیا کار با داده‌هات رو ساده‌تر کنیم</h2>
            <p>
              بگو الان با اطلاعاتت چه کاری انجام می‌دی و دوست داری کدوم بخش
              راحت‌تر بشه
            </p>
            <div className={styles.closingActions}>
              <Link href={inquiryHref} data-fill-button>
                درباره کارم توضیح می‌دم
              </Link>
              <Link href="/services" data-secondary-action>
                همه خدمات
              </Link>
            </div>
          </div>
          <div className={styles.closingVisual}>
            <Image
              src="/brand/home-service-cards/custom-excel.webp"
              alt=""
              width={896}
              height={504}
              sizes="(max-width: 460px) 80vw, (max-width: 740px) 320px, 390px"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
