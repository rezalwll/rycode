import { ServiceCost } from "./ServiceCost";
import { DeviceImage } from "@/components/DeviceImage";
import Link from "next/link";
import Image from "next/image";
import picker from "./WebsiteTypePicker.module.css";
import {
  ArrowLeft,
  Blocks,
  Building2,
  CalendarDays,
  BriefcaseBusiness,
  Check,
  CodeXml,
  Globe2,
  Layers3,
  PanelsTopLeft,
  RefreshCcw,
  Target,
  Gauge,
  MousePointer2,
  Search,
  Settings2,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { DisclosureIcon } from "@/components/content/DisclosureIcon";
import { Fragment, type ReactNode } from "react";
import { HomeWorkSection } from "@/components/pages/HomeWorkSection";
import { WebsiteDesignHero } from "./WebsiteDesignHero";
import { WebsiteTypePicker } from "./WebsiteTypePicker";
import { websiteDesignCopy as copy } from "./website-design-copy";
import styles from "./WebsiteDesignPage.module.css";

const inquiryHref = "/contact?service=build";
const formatNumber = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });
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

const qualityIcons = [
  Smartphone,
  Gauge,
  MousePointer2,
  Search,
  Settings2,
  Blocks,
];
type Artwork = {
  src: string;
  alt: string;
};

const websiteArtwork = {
  shop: {
    src: "/brand/home-service-cards/online-store.webp",
    alt: "نمای فروشگاه پوشاک سابینا",
  },
  customSite: {
    src: "/brand/portfolio/desktop-views/chidar.webp",
    alt: "صفحه اصلی فروشگاه مبلمان چیدار با نمای چیدمان اتاق نشیمن",
  },
} satisfies Record<string, Artwork>;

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
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      className={styles.designSection}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`}>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function ArtworkPreview({
  artwork,
  frame,
  sizes,
}: {
  artwork: Artwork;
  frame: string;
  sizes: string;
}) {
  return (
    <figure className={`${styles.artwork} ${frame}`}>
      <DeviceImage
        src={artwork.src}
        alt={artwork.alt}
        fill
        sizes={sizes}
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
        <DesignSection id="website-quality" title={copy.quality.title}>
          <p>{copy.quality.subtitle}</p>
          <div className={styles.qualityGrid}>
            {copy.quality.items.map((item, index) => {
              const Icon = qualityIcons[index];
              return (
                <article key={item.number}>
                  <span className={styles.qualityIcon}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>
        </DesignSection>

        <DesignSection id="website-platform" title={copy.comparison.title}>
          <p>{copy.comparison.subtitle}</p>
          <div className={styles.comparisonGrid}>
            <article className={styles.recommended}>
              <ArtworkPreview
                artwork={websiteArtwork.customSite}
                frame={`${styles.comparisonArtwork} ${styles.customSiteArtwork}`}
                sizes="(max-width: 620px) 90vw, 520px"
              />
              <div className={styles.recommendedHeading}>
                <h3>{copy.comparison.customTitle}</h3>
                <span>{copy.comparison.recommendation}</span>
              </div>
              <p>{copy.comparison.custom}</p>
              <Link href={inquiryHref} data-fill-button>
                {copy.comparison.action}
              </Link>
            </article>
            <article>
              <ArtworkPreview
                artwork={websiteArtwork.shop}
                frame={styles.comparisonArtwork}
                sizes="(max-width: 620px) 90vw, 520px"
              />
              <h3>{copy.comparison.wordpressTitle}</h3>
              <p>{copy.comparison.wordpress}</p>
            </article>
          </div>
        </DesignSection>

        <DesignSection id="website-process" title={copy.process.title}>
          <Paragraphs
            items={[copy.process.subtitle, ...copy.process.paragraphs]}
          />
          <ol className={styles.steps}>
            {copy.process.items.map((step) => (
              <li key={step.number}>
                <span className={styles.number} aria-hidden="true">
                  {formatNumber.format(Number(step.number))}
                </span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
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
