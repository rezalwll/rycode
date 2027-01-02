import { ServiceHeroCopy } from "./ServiceHeading";
import { DeviceImage } from "@/components/DeviceImage";
import Link from "next/link";
import { MonitorSmartphone, Rocket, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { websiteDesignHeroCopy } from "./website-design-copy";
import styles from "./WebsiteDesignHero.module.css";

const featureIcons = [MonitorSmartphone, ShieldCheck, Rocket] as const;

export function WebsiteDesignHero({
  locale,
  inquiryHref,
  secondaryHref,
}: {
  locale: Locale;
  inquiryHref: string;
  secondaryHref: string;
}) {
  const copy = websiteDesignHeroCopy[locale];

  return (
    <section
      className={styles.hero}
      aria-labelledby="website-title"
      dir={locale === "fa" ? "rtl" : "ltr"}
    >
      <div className={styles.layout}>
        <div className={styles.copy}>
          <ServiceHeroCopy
            locale={locale}
            id="website-title"
            title={<>{copy.titleStart} <span>{copy.titleEnd}</span></>}
            lead={copy.subtitle}
            description={copy.description}
          >
            <Link href={inquiryHref} data-fill-button>
              {copy.primary}
            </Link>
            <a href={secondaryHref} data-secondary-action>
              {copy.secondary}
            </a>
          </ServiceHeroCopy>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <DeviceImage
            src="/brand/website-design/hero-mist-agnia.webp"
            alt=""
            fill
            contain
            sizes="(max-width: 660px) calc(100vw - 40px), (max-width: 899px) 620px, (max-width: 1200px) 46vw, 544px"
            fetchPriority="high"
            loading="eager"
          />
        </div>
        <ul className={styles.features} role="list">
          {copy.features.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <li key={feature}>
                <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                {feature}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
