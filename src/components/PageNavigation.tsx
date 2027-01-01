import { ArrowLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { ProgressLink } from "./ProgressLink";
import styles from "./PageNavigation.module.css";

type Destination = { name: string; path: string };

export function PageBackLink({ name, path }: Destination) {
  return (
    <ProgressLink href={path} className={styles.back} data-page-back>
      <ArrowLeft size={16} aria-hidden="true" />
      {name}
    </ProgressLink>
  );
}

export function Breadcrumbs({
  items,
  current,
  locale,
  className,
}: {
  items: Destination[];
  current: string;
  locale: Locale;
  className?: string;
}) {
  return (
    <nav
      data-breadcrumbs
      aria-label={locale === "fa" ? "مسیر صفحه" : "Breadcrumb"}
      className={className}
    >
      <ol className={styles.trail}>
        {items.map(({ name, path }, index) => (
          <li key={path}>
            {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
            <ProgressLink href={path}>{name}</ProgressLink>
          </li>
        ))}
        <li>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
