import { ServiceCost } from "./ServiceCost";
import { DeviceImage } from "@/components/DeviceImage";
import Link from "next/link";
import Image from "next/image";
import { projectCapture } from "@/lib/project-captures";
import picker from "./WebsiteTypePicker.module.css";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  CodeXml,
  Globe2,
  HeartHandshake,
  Layers3,
  MessagesSquare,
  PanelsTopLeft,
  RefreshCcw,
  Rocket,
  Route,
  ShoppingBag,
  Sparkles,
  Target,
} from "lucide-react";
import { DisclosureIcon } from "@/components/content/DisclosureIcon";
import { Fragment, type ReactNode } from "react";
import { HomeWorkSection } from "@/components/pages/HomeWorkSection";
import { WebsiteDesignHero } from "./WebsiteDesignHero";
import { WebsiteTypePicker } from "./WebsiteTypePicker";
import { websiteDesignCopy as copy } from "./website-design-copy";
import styles from "./WebsiteDesignPage.module.css";

const inquiryHref = "/contact?service=build";
const formatNumber = new Intl.NumberFormat("fa-IR", {
  minimumIntegerDigits: 2,
});
const typeIcons = {
  corporate: Building2,
  ecommerce: ShoppingBag,
  wordpress: PanelsTopLeft,
  custom: CodeXml,
  industry: BriefcaseBusiness,
  landing: Target,
  multilingual: Globe2,
  redesign: RefreshCcw,
};

const processIcons = [MessagesSquare, Route, CodeXml, Rocket, HeartHandshake];

function InlineCopy({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, index) => (
      <Fragment key={index}>
        {index % 2 === 0 ? (
          part
        ) : part === "سئو و رشد" ? (
          <Link href="/services/grow">{part}</Link>
        ) : (
          <strong>{part}</strong>
        )}
      </Fragment>
    ));
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return items.map((text) => (
    <p key={text}>
      <InlineCopy text={text} />
    </p>
  ));
}

function DesignSection({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section
      className={styles.designSection}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <header>
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{subtitle}</p>
      </header>
      {children}
    </section>
  );
}

function ProjectPreview({ slug, alt }: { slug: string; alt: string }) {
  return (
    <figure className={styles.preview}>
      <Image
        src={projectCapture(slug)}
        width={1440}
        height={875}
        sizes="(max-width: 700px) 85vw, (max-width: 1200px) 40vw, 460px"
        alt={alt}
      />
      <Image
        src={projectCapture(slug, true)}
        width={1080}
        height={1920}
        sizes="(max-width: 700px) 23vw, 120px"
        alt=""
      />
    </figure>
  );
}

export function WebsiteDesignPage() {
  return (
    <main className={styles.page} data-website-design-page dir="rtl">
      <WebsiteDesignHero
        locale="fa"
        inquiryHref={inquiryHref}
        secondaryHref="#website-types"
      />
      <div className={styles.container}>
        <section
          className={picker.section}
          id="website-types"
          aria-labelledby="website-types-title"
        >
          <header className={picker.header}>
            <div>
              <h2 id="website-types-title">{copy.types.title}</h2>
              <p>{copy.types.subtitle}</p>
            </div>
            <Image
              src="/brand/website-design/site-picker.svg"
              width={360}
              height={280}
              alt=""
              className={picker.art}
            />
          </header>
          <WebsiteTypePicker
            items={copy.types.items.map((item) => {
              const Icon = typeIcons[item.id];
              return {
                id: item.id,
                label: item.label,
                shortLabel: item.shortLabel,
                icon: <Icon size={20} aria-hidden />,
                title: item.title,
                summary: (
                  <>
                    <p className={picker.lead}>{item.lead}</p>
                    <Paragraphs items={item.paragraphs} />
                  </>
                ),
                details: (
                  <>
                    <h4>
                      <span className={picker.badge}>
                        <Layers3 size={20} aria-hidden />
                      </span>
                      {item.listTitle}
                    </h4>
                    <ul className={picker.features}>
                      {item.features.map((feature) => (
                        <li key={feature}>
                          <span>
                            <Check size={15} strokeWidth={2.5} aria-hidden />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={
                        item.id === "corporate"
                          ? "/services/corporate-website-design"
                          : inquiryHref
                      }
                      data-secondary-action
                    >
                      {item.link}
                    </Link>
                  </>
                ),
              };
            })}
          />
        </section>
      </div>
      <HomeWorkSection placement="website" />
      <div className={styles.container}>
        <DesignSection
          id="website-quality"
          title={copy.quality.title}
          subtitle={copy.quality.subtitle}
        >
          <div className={styles.qualityGrid}>
            {copy.quality.items.map((item) => (
              <article key={item.icon}>
                <svg
                  className={styles.qualityIcon}
                  aria-hidden="true"
                  viewBox="0 0 120 104"
                >
                  <use
                    href={`/brand/website-design/qualities.svg#${item.icon}`}
                  />
                </svg>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </DesignSection>

        <DesignSection
          id="website-platform"
          title={copy.comparison.title}
          subtitle={copy.comparison.subtitle}
        >
          <div className={styles.comparisonGrid}>
            <article>
              <ProjectPreview
                slug="chidar"
                alt="نمای دسکتاپ و موبایل فروشگاه مبلمان چیدار"
              />
              <div className={styles.platformHeading}>
                <h3>
                  <CodeXml size={21} aria-hidden />
                  {copy.comparison.customTitle}
                </h3>
                <span>
                  <Sparkles size={14} aria-hidden />
                  {copy.comparison.recommendation}
                </span>
              </div>
              <p>{copy.comparison.custom}</p>
              <Link href={inquiryHref} data-secondary-action>
                {copy.comparison.action}
              </Link>
            </article>
            <article>
              <ProjectPreview
                slug="sabina"
                alt="نمای دسکتاپ و موبایل فروشگاه پوشاک سابینا"
              />
              <div className={styles.platformHeading}>
                <h3>
                  <PanelsTopLeft size={21} aria-hidden />
                  {copy.comparison.wordpressTitle}
                </h3>
              </div>
              <p>{copy.comparison.wordpress}</p>
              <a href="#website-cost" data-secondary-action>
                {copy.cost.title}
              </a>
            </article>
          </div>
        </DesignSection>

        <DesignSection
          id="website-process"
          title={copy.process.title}
          subtitle={copy.process.subtitle}
        >
          <ol className={styles.steps} role="list">
            {copy.process.items.map((step, index) => {
              const Icon = processIcons[index];
              return (
                <li key={step.number}>
                  <span className={styles.marker} aria-hidden="true">
                    <Icon size={25} />
                    <span>{formatNumber.format(Number(step.number))}</span>
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              );
            })}
          </ol>
        </DesignSection>

        <ServiceCost
          id="website-cost"
          className={styles.websiteCost}
          copy={copy.cost}
          icons={[Building2, ShoppingBag, CalendarDays]}
          href={`${inquiryHref}&intent=quote#project-inquiry`}
        />

        <section className={styles.faq} aria-labelledby="website-faq-title">
          <h2 id="website-faq-title">{copy.faq.title}</h2>
          <div className={styles.faqGrid}>
            {copy.faq.items.map((item) => (
              <details key={item.question} name="website-faq">
                <summary>
                  {item.question}
                  <DisclosureIcon />
                </summary>
                <p>
                  <InlineCopy text={item.answer} />
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section
        className={styles.closing}
        id="website-closing"
        aria-labelledby="website-closing-title"
        data-closing-banner="standard"
      >
        <div className={styles.closingCopy}>
          <h2 id="website-closing-title">{copy.closing.title}</h2>
          <p>{copy.closing.description}</p>
          <div className={styles.actions}>
            <Link href={inquiryHref} data-fill-button>
              <ArrowLeft size={20} aria-hidden="true" />
              {copy.closing.primary}
            </Link>
            <Link href="/services" data-secondary-action>
              {copy.closing.secondary}
            </Link>
          </div>
        </div>
        <div className={styles.closingArt}>
          <DeviceImage
            src="/brand/website-design/closing-laptop.webp"
            alt="سایت معماری دیدمان روی لپ‌تاپ"
            fill
            sizes="(max-width: 840px) calc(100vw - 40px), 490px"
          />
        </div>
      </section>
    </main>
  );
}
