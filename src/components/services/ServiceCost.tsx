import Link from "next/link";
import { ArrowLeft, type LucideIcon } from "lucide-react";
import styles from "./ServiceCost.module.css";

type Factor = { title: string; body: string; id?: string };
type CostCopy = {
  title: string;
  subtitle: string;
  factors: readonly [Factor, Factor, Factor];
  inquiryTitle: string;
  inquiryBody: string;
  action: string;
};

export function ServiceCost({
  id,
  copy,
  icons,
  href,
  className = "",
}: {
  id: string;
  copy: CostCopy;
  icons: readonly [LucideIcon, LucideIcon, LucideIcon];
  href: string;
  className?: string;
}) {
  const titleId = id + "-title";
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`${styles.costSection} ${className}`}
    >
      <div>
        <h2 id={titleId}>{copy.title}</h2>
        <p>{copy.subtitle}</p>
        <ul className={styles.costFactors}>
          {copy.factors.map(({ title, body, id: factorId }, index) => {
            const Icon = icons[index];
            return (
              <li key={title} id={factorId}>
                <Icon size={22} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles.costInquiry}>
        <h3>{copy.inquiryTitle}</h3>
        <p>{copy.inquiryBody}</p>
        <Link href={href}>
          {copy.action}
          <ArrowLeft size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
