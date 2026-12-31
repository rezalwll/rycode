import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import styles from "./ProjectCardArtwork.module.css";

export function ProjectCardArtwork({
  image,
  imageAlt = "",
  title,
  summary,
  locale,
  preview = false,
  stacked = false,
}: {
  image: string | null;
  imageAlt?: string;
  title: string;
  summary: string;
  locale: Locale;
  preview?: boolean;
  stacked?: boolean;
}) {
  const Heading = preview ? "p" : "h3";
  const composed = Boolean(
    image?.startsWith("/brand/portfolio/") &&
    (image.endsWith("/cover.webp") || image.includes("/composed/")),
  );
  const sizes = "(max-width: 767px) calc(100vw - 40px), (max-width: 1200px) 90vw, 1120px";

  return (
    <div
      className={styles.artwork}
      data-stacked-project={stacked || undefined}
      dir={locale === "fa" ? "rtl" : "ltr"}
      data-card-preview={preview || undefined}
      data-composed={composed || undefined}
    >
      {image && (
        <Image
          className={styles.image}
          src={image}
          alt={imageAlt}
          loading={preview ? "eager" : "lazy"}
          unoptimized={preview || !/^\/(?!\/|media\/)/.test(image)}
          sizes={sizes}
          {...(composed ? { width: 1600, height: 925 } : { fill: true })}
        />
      )}
      {!preview && !stacked && (
        <span className={styles.arrow} aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      )}
      <div className={styles.caption}>
        <Heading className={styles.title}>{title}</Heading>
        {summary && <p className={styles.summary}>{summary}</p>}
      </div>
    </div>
  );
}
