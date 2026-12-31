import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { ProgressLink } from "@/components/ProgressLink";
import { localizedHref, type Locale } from "@/lib/i18n";
import type { PublicContent } from "@/server/content";
import styles from "./ProjectDetail.module.css";

const portfolio = "/brand/portfolio";
const desktopCaptureSlugs = new Set([
  "agnia",
  "ara",
  "chidar",
  "didman",
  "mist",
  "notava",
  "parnian",
  "pooliva",
  "rokhnama",
  "roshdahang",
  "sabina",
  "tabara",
  "veloura",
  "zarvad",
]);

export function ProjectHero({
  content,
  locale,
  desktop,
  mobile,
  preview,
}: {
  content: PublicContent;
  locale: Locale;
  desktop: string[];
  mobile: string[];
  preview: boolean;
}) {
  const fa = locale === "fa";
  const dir = fa ? "rtl" : "ltr";
  const { slug, title, category, image, imageAlt, project } = content;
  const firstDesktop = desktop[0];
  // Use the dedicated capture for the shipped gallery. Honor CMS replacements.
  const desktopImage =
    desktopCaptureSlugs.has(slug) &&
    firstDesktop === `${portfolio}/${slug}/01.webp`
      ? `${portfolio}/desktop-views/${slug}.webp`
      : firstDesktop;
  const primaryImage = desktopImage || image;
  const featuredMobile = `${portfolio}/sabina/mobile/03.jpg`;
  const hasFeaturedMobile =
    image === `${portfolio}/sabina/cover.webp` &&
    mobile.includes(featuredMobile);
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
            <h1 id="project-title" dir="auto">
              {title}
            </h1>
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
                  <div className={styles.heroPicture}>
                    <Image
                      src={primaryImage}
                      alt={
                        desktopImage
                          ? fa
                            ? `نمای دسکتاپ ${title}`
                            : `${title} on desktop`
                          : imageAlt || title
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
                    />
                  </div>
                  <figcaption dir={dir}>
                    {desktopImage
                      ? fa
                        ? "نمای پروژه در دسکتاپ"
                        : "Desktop project view"
                      : fa
                        ? "تصویر پروژه"
                        : "Project image"}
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
          </div>
        )}
      </div>
    </section>
  );
}
