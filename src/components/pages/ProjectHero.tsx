import Image from "next/image";
import { ArrowDownLeft, ChevronRight } from "lucide-react";
import { ProgressLink } from "@/components/ProgressLink";
import { localizedHref, type Locale } from "@/lib/i18n";
import type { PublicContent } from "@/server/content";
import styles from "./ProjectDetail.module.css";

type HeroPhoto = {
  src: string;
  alt: Record<Locale, string>;
  caption?: Record<Locale, string>;
  position?: string;
  background?: string;
  fit?: "contain";
  mobile?: string;
};

const portfolio = "/brand/portfolio";
const visuals = `${portfolio}/hero-visuals`;

// Match the original cover so a custom cover chosen in the CMS takes precedence.
const heroPhotos: Record<string, HeroPhoto | undefined> = {
  [`${portfolio}/sabina/cover.webp`]: {
    src: `${portfolio}/sabina/hero-campaign.avif`,
    alt: {
      fa: "دو مدل با کت‌های روشن از مجموعه پوشاک سابینا",
      en: "Two fashion models wearing light jackets from the Sabina collection",
    },
    caption: { fa: "تصویر مجموعه سابینا", en: "Sabina collection photograph" },
    position: "center 20%",
    mobile: `${portfolio}/sabina/mobile/03.jpg`,
  },
  [`${portfolio}/agnia/cover.webp`]: {
    src: `${visuals}/agnia.webp`,
    alt: {
      fa: "پرتره کمپین زیبایی آگنیا",
      en: "Portrait from the Agnia beauty campaign",
    },
    position: "center 40%",
  },
  [`${portfolio}/chidar/cover.webp`]: {
    src: `${visuals}/chidar.webp`,
    alt: {
      fa: "مبلمان چیدار در یک نشیمن",
      en: "Chidar furniture in a living room",
    },
  },
  [`${portfolio}/didman/cover.webp`]: {
    src: `${visuals}/didman.jpg`,
    alt: { fa: "ویلای افق در غروب", en: "Ofogh Villa at sunset" },
  },
  [`${portfolio}/rokhnama/cover.webp`]: {
    src: `${visuals}/rokhnama.webp`,
    alt: {
      fa: "پرتره با گل‌های آبی از استودیو رخ‌نما",
      en: "Portrait with blue flowers from Rokhnama Studio",
    },
  },
  [`${portfolio}/composed/mist.webp`]: {
    src: `${visuals}/mist.avif`,
    alt: {
      fa: "پرتره با گل نارنجی برای فروشگاه میست",
      en: "Portrait with an orange flower for Mist",
    },
    position: "center 43%",
  },
  [`${portfolio}/veloura/cover.webp`]: {
    src: `${visuals}/veloura.avif`,
    alt: { fa: "شیشه عطر قرمز ولورا", en: "Red Veloura perfume bottle" },
    fit: "contain",
    background: "#570e1e",
  },
};

export function ProjectHero({
  content,
  locale,
  gallery,
  mobile,
  preview,
}: {
  content: PublicContent;
  locale: Locale;
  gallery: string[];
  mobile: string[];
  preview: boolean;
}) {
  const fa = locale === "fa";
  const dir = fa ? "rtl" : "ltr";
  const { title, summary, category, image, imageAlt, project } = content;
  const photo = image ? heroPhotos[image] : undefined;
  const primaryImage = photo?.src || image || gallery[0];
  const featuredMobile = photo?.mobile;
  const hasFeaturedMobile = featuredMobile && mobile.includes(featuredMobile);
  const mobileImage = hasFeaturedMobile ? featuredMobile : mobile[0];
  const facts = [
    { label: fa ? "حوزه پروژه" : "Industry", value: project?.industry },
    { label: fa ? "خدمات" : "Services", value: category },
    { label: fa ? "کارفرما" : "Client", value: project?.client },
    {
      label: fa ? "سال اجرا" : "Year",
      value: project?.year?.toLocaleString(fa ? "fa-IR" : "en-US", {
        useGrouping: false,
      }),
    },
  ].filter((fact) => fact.value);

  return (
    <section
      className={styles.hero}
      aria-labelledby="project-title"
      data-project-hero
    >
      <div className={styles.heroShell}>
        <div className={styles.heroMast}>
          {preview && (
            <p className={styles.heroPreview}>
              {fa ? "پیش‌نمایش خصوصی پروژه" : "Private project preview"}
            </p>
          )}
          <ProgressLink
            href={localizedHref("/work", locale)}
            className={styles.back}
          >
            <ChevronRight size={16} aria-hidden="true" />
            {fa ? "پروژه‌های رایکد" : "RYCODE projects"}
          </ProgressLink>
          <div className={styles.heroIntro}>
            <div>
              <h1 id="project-title" dir="auto">
                {title}
              </h1>
              {summary && <p dir="auto">{summary}</p>}
            </div>
            {facts.length > 0 && (
              <dl className={styles.facts}>
                {facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd dir="auto">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
        {(primaryImage || mobileImage) && (
          <div className={styles.heroShowcase}>
            <div className={styles.heroMedia}>
              {primaryImage && (
                <figure>
                  <div
                    className={styles.heroPicture}
                    style={{ backgroundColor: photo?.background }}
                  >
                    <Image
                      src={primaryImage}
                      alt={
                        photo?.alt[locale] || (image ? imageAlt : "") || title
                      }
                      fill
                      sizes={
                        mobileImage
                          ? "(max-width: 540px) calc(100vw - 60px), (max-width: 1392px) 57vw, 710px"
                          : "(max-width: 1392px) 95vw, 1220px"
                      }
                      fetchPriority="high"
                      loading="eager"
                      unoptimized={primaryImage.startsWith("/media/")}
                      style={{
                        objectFit: photo?.fit || (photo ? "cover" : "contain"),
                        objectPosition: photo?.position,
                      }}
                    />
                  </div>
                  <figcaption dir={dir}>
                    {photo?.caption?.[locale] ||
                      (fa ? "تصویر پروژه" : "Project image")}
                  </figcaption>
                </figure>
              )}
              {mobileImage && (
                <figure>
                  <div className={styles.heroPhoneStage}>
                    <div className={styles.heroHandset}>
                      <Image
                        src={mobileImage}
                        alt={fa ? `نمای موبایل ${title}` : `${title} on mobile`}
                        fill
                        sizes="(max-width: 540px) 145px, 225px"
                        unoptimized={mobileImage.startsWith("/media/")}
                      />
                    </div>
                  </div>
                  <figcaption dir={dir}>
                    {hasFeaturedMobile
                      ? fa
                        ? "کاتالوگ فروشگاه در موبایل"
                        : "Mobile storefront catalog"
                      : fa
                        ? "نمای پروژه در موبایل"
                        : "Mobile project view"}
                  </figcaption>
                </figure>
              )}
            </div>
            {(gallery.length > 0 || mobile.length > 0) && (
              <a className={styles.heroGalleryLink} href="#project-views">
                {fa ? "دیدن نماهای سایت" : "Explore project views"}
                <ArrowDownLeft size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
