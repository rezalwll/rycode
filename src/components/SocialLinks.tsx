import Image from "next/image";
import { siteSettings } from "@/server/content";
import { socialProfiles } from "@/content/social-networks";
import { translate, type Locale } from "@/lib/i18n";
import styles from "./SocialLinks.module.css";

export async function SocialLinks({
  locale,
  variant,
}: {
  locale: Locale;
  variant: "footer" | "contact";
}) {
  const profiles = socialProfiles(await siteSettings());

  return (
    <div
      className={styles.links}
      data-social-networks={variant}
      role="group"
      aria-label={translate("Social media", locale)}
    >
      {profiles.map(({ name, icon, href }) => {
        const label = translate(name, locale);
        return (
          <a
            key={name}
            data-social-network={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            <Image src={icon} width={32} height={32} alt="" unoptimized />
          </a>
        );
      })}
    </div>
  );
}
