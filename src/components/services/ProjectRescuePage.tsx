import { FaqList, PublicFaq } from "@/components/content/PublicFaq";
import { ServiceHeroCopy } from "./ServiceHeading";
import Image from "next/image";
import { DeviceImage } from "@/components/DeviceImage";
import Link from "next/link";
import { ActionBannerArt } from "@/components/content/ActionBannerArt";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Blocks,
  BriefcaseBusiness,
  Bug,
  Calculator,
  CalendarDays,
  Check,
  CircleHelp,
  ClipboardCheck,
  CodeXml,
  FolderOpen,
  Globe2,
  Gauge,
  Laptop,
  LayoutGrid,
  Layers3,
  PackageCheck,
  Route,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  TriangleAlert,
  Users,
  Zap,
} from "lucide-react";
import { lookupContent } from "@/server/content";
import { rescueCopy as copy } from "./rescue-copy";
import { RescueServices } from "./RescueServices";
import styles from "./ProjectRescuePage.module.css";

const inquiryHref = "/contact?service=rescue";
const processIcons = [Search, ShieldCheck, PackageCheck];
const services = {
  diagnosis: { Icon: Search, label: "عیب‌یابی" },
  "fix-bugs": { Icon: Bug, label: "رفع باگ" },
  "finish-project": { Icon: FolderOpen, label: "تکمیل پروژه" },
  "add-features": { Icon: Blocks, label: "توسعه امکانات" },
  wordpress: { Icon: ShoppingBag, label: "وردپرس" },
  performance: { Icon: Gauge, label: "بهبود سرعت" },
  "legacy-code": { Icon: CodeXml, label: "اصلاح کد" },
  deployment: { Icon: Server, label: "انتقال پروژه" },
};
const sectionLinks = [
  { href: "#rescue-findings", label: "امکانات", Icon: LayoutGrid },
  { href: "#rescue-incident", label: "فرآیند کار", Icon: Route },
  { href: "/work", label: "پروژه‌های انجام‌شده", Icon: BriefcaseBusiness },
  { href: "#rescue-faq", label: "سوالات متداول", Icon: CircleHelp },
] as const;

function InquiryLink({ children }: { children: ReactNode }) {
  return (
    <Link data-fill-button href={inquiryHref}>
      {children}
      <ArrowUpLeft size={17} aria-hidden="true" />
    </Link>
  );
}

export async function ProjectRescuePage() {
  const { content: wordpress } = await lookupContent(
    "SERVICE",
    "wordpress-troubleshooting",
    "fa",
  );
  return (
    <main className={styles.page} dir="rtl" data-project-rescue-page>
      <div className={styles.introRegion}>
        <div className={styles.introContainer}>
          <header className={styles.hero}>
            <div className={styles.heroIntro}>
              <ServiceHeroCopy
                title={<>{copy.hero.titleStart} <span>{copy.hero.titleEnd}</span></>}
                lead={copy.hero.lead}
                description={copy.hero.intro}
              >
                <InquiryLink>{copy.hero.primary}</InquiryLink>
                <a data-secondary-action href="#rescue-findings">
                  {copy.hero.secondary}
                </a>
              </ServiceHeroCopy>
            </div>
            <div className={styles.heroVisual}>
              <DeviceImage
                className={styles.heroPhoto}
                src="/brand/project-rescue/hero-code-desk.webp"
                alt="فروشگاه عطر ولورا روی لپ‌تاپ"
                fill
                sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 44vw, 495px"
                fetchPriority="high"
              />
            </div>
          </header>

          <section
            className={styles.situations}
            id="rescue-signs"
            aria-labelledby="rescue-situations-title"
          >
            <h2 id="rescue-situations-title">{copy.situations.title}</h2>
            <div className={styles.situationGrid}>
              {copy.situations.items.map(({ title, description, target }) => (
                <a
                  className={styles.situation}
                  key={target}
                  href={`#${target}`}
                >
                  <svg viewBox="0 0 128 112" aria-hidden>
                    <use
                      href={`/brand/project-rescue/problems.svg#${target}`}
                    />
                  </svg>
                  <h3>
                    {title}
                    <ArrowLeft size={17} aria-hidden />
                  </h3>
                  <p>{description}</p>
                </a>
              ))}
            </div>
            <nav
              className={styles.heroNav}
              aria-label="دسترسی سریع به بخش‌های رفع باگ"
            >
              {sectionLinks.map(({ href, label, Icon }) => (
                <Link href={href} key={href}>
                  <Icon size={17} aria-hidden />
                  {label}
                </Link>
              ))}
            </nav>
          </section>
        </div>
      </div>

      <div className={styles.container}>
        <section
          className={`${styles.section} ${styles.findings}`}
          id="rescue-findings"
          aria-labelledby="rescue-findings-title"
        >
          <h2 id="rescue-findings-title">{copy.services.title}</h2>
          <RescueServices
            items={copy.services.items.map(
              ({ id, title, summary, highlights, image }) => {
                const { Icon, label } = services[id];
                return {
                  id,
                  title,
                  label,
                  icon: <Icon size={20} aria-hidden />,
                  panel: (
                    <>
                      <div className={styles.servicePhoto}>
                        <DeviceImage
                          src={image}
                          alt=""
                          fill
                          sizes="(max-width: 860px) 90vw, (max-width: 1200px) 55vw, 660px"
                        />
                      </div>
                      <h3 id={`rescue-title-${id}`}>{title}</h3>
                      <p>{summary}</p>
                      <ul className={styles.highlights} role="list">
                        {highlights.map((highlight) => (
                          <li key={highlight}>
                            <Check size={19} aria-hidden />
                            <bdi>{highlight}</bdi>
                          </li>
                        ))}
                      </ul>
                      <Link
                        data-secondary-action
                        href={`${inquiryHref}#project-inquiry`}
                      >
                        درخواست بررسی پروژه
                      </Link>
                    </>
                  ),
                };
              },
            )}
          />
          {wordpress && (
            <div className={styles.specialty}>
              <Globe2 size={22} aria-hidden />
              <h3 id="specialty-services-title">خدمات تخصصی این بخش</h3>
              <Link data-secondary-action href={`/services/${wordpress.slug}`}>
                {wordpress.title}
              </Link>
            </div>
          )}
        </section>

        <section
          className={`${styles.section} ${styles.processFeature}`}
          id="rescue-incident"
          aria-labelledby="rescue-incident-title"
        >
          <h2 id="rescue-incident-title">{copy.process.title}</h2>
          <div className={styles.photoBanner}>
            <DeviceImage
              src="/brand/project-rescue/process-workspace.webp"
              alt="فضای کار روشن با میزهای مجهز به مانیتور کنار پنجره"
              fill
              sizes="(max-width: 860px) 90vw, (max-width: 1200px) 42vw, 475px"
            />
          </div>
          <ol className={styles.timeline} role="list">
            {copy.process.items.map(({ title, text }, index) => {
              const Icon = processIcons[index];
              return (
                <li key={title}>
                  <span className={styles.stepIcon} aria-hidden>
                    <Icon size={23} />
                    <b>{(index + 1).toLocaleString("fa-IR")}</b>
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          className={`${styles.section} ${styles.estimate}`}
          id="rescue-checklist"
          aria-labelledby="rescue-checklist-title"
        >
          <header className={styles.estimateHead}>
            <div>
              <h2 id="rescue-checklist-title">شروع بررسی و برآورد هزینه</h2>
              <p>
                مشکل پروژه‌ات رو برامون بفرست تا بعد از بررسی اولیه، محدوده کار و
                برآورد هزینه رو بهت اعلام کنیم
              </p>
            </div>
            <div className={styles.estimateArt}>
              <Image
                src="/brand/project-rescue/estimate-checklist.webp"
                alt=""
                fill
                sizes="(max-width: 350px) calc(100vw - 40px), (max-width: 620px) 310px, 400px"
              />
            </div>
          </header>
          <div className={styles.inquiryGrid}>
            {[
              {
                id: "rescue-intake",
                icon: ClipboardCheck,
                rowIcons: [Laptop, TriangleAlert, CalendarDays],
                ...copy.gettingStarted,
              },
              {
                id: "rescue-cost",
                icon: Calculator,
                rowIcons: [Layers3, Laptop, Users],
                ...copy.cost,
              },
            ].map(({ id, icon: Icon, title, summary, items, action, rowIcons }) => (
              <article className={styles.inquiryCard} id={id} key={id}>
                <div className={styles.inquiryHeading}>
                  <span className={styles.inquiryIcon}>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{summary}</p>
                  </div>
                </div>
                <dl className={styles.inquiryList}>
                  {items.map(({ label, value }, index) => {
                    const RowIcon = rowIcons[index];

                    return (
                      <div key={label}>
                        <dt>
                          <span className={styles.inquiryListIcon}>
                            <RowIcon size={17} aria-hidden="true" />
                          </span>
                          {label}
                        </dt>
                        <dd>{value}</dd>
                      </div>
                    );
                  })}
                </dl>
                <Link href={inquiryHref} data-secondary-action>
                  {action}
                </Link>
              </article>
            ))}
          </div>
          <div className={styles.inquiryNotes}>
            <article className={styles.inquiryNote} id="rescue-rebuild">
              <span className={styles.inquiryIcon}>
                <RefreshCw size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>{copy.rebuild.title}</h3>
                <p>{copy.rebuild.summary}</p>
              </div>
              <Link href={inquiryHref} data-secondary-action>
                {copy.rebuild.action}
              </Link>
            </article>
            <article
              className={`${styles.inquiryNote} ${styles.inquiryUrgent}`}
              id="rescue-urgent"
            >
              <span className={styles.inquiryIcon}>
                <Zap size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>{copy.urgent.title}</h3>
                <p>{copy.urgent.summary}</p>
              </div>
              <Link href={inquiryHref} data-secondary-action>
                {copy.urgent.action}
              </Link>
            </article>
          </div>
        </section>

        <PublicFaq
          className={styles.section}
          id="rescue-faq"
          titleId="rescue-faq-title"
          title={copy.faq.title}
        >
          <FaqList name="rescue-faq" items={copy.faq.items} />
        </PublicFaq>

        <section
          className={styles.closing}
          id="rescue-work"
          aria-labelledby="rescue-closing-title"
          data-closing-banner="standard"
        >
          <div className={styles.closingCopy} data-action-banner="quiet">
            <h2 id="rescue-closing-title">{copy.closing.title}</h2>
            <p>بگو پروژه الان کجاست و دوست داری به چه نتیجه‌ای برسی</p>
            <div className={styles.actions}>
              <InquiryLink>{copy.closing.primary}</InquiryLink>
              <Link data-secondary-action href="/work">
                {copy.work.action}
              </Link>
            </div>
            <ActionBannerArt />
          </div>
          <div className={styles.closingPhoto}>
            <Image
              src="/brand/project-rescue/consultation-room.webp"
              alt="میز جلسه کنار پنجره‌های یک دفتر روشن"
              fill
              sizes="(max-width: 760px) 48vw, 400px"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
