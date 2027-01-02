import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { DisclosureIcon } from "./DisclosureIcon";
import styles from "./PublicFaq.module.css";

export function PublicFaq({
  id,
  titleId,
  title,
  intro,
  className,
  children,
}: {
  id?: string;
  titleId: string;
  title: string;
  intro?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={titleId} className={className}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <div>
              <h2 id={titleId}>{title}</h2>
              {intro}
            </div>
          </div>
          <div className={styles.body}>{children}</div>
        </div>
      </div>
    </section>
  );
}

type Question =
  | { question: string; answer: ReactNode }
  | readonly [question: string, answer: ReactNode];

export function FaqList({
  items,
  name,
  locale = "fa",
  id,
}: {
  items: readonly Question[];
  name: string;
  locale?: Locale;
  id?: string;
}) {
  const number = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });

  return (
    <div id={id} className={styles.list} data-public-faq>
      {items.map((item, index) => {
        const [question, answer] =
          "question" in item ? [item.question, item.answer] : item;
        return (
          <details key={question} name={name} open={index === 0}>
            <summary>
              <span className={styles.number} aria-hidden="true">
                {number.format(index + 1)}
              </span>
              <span>{question}</span>
              <DisclosureIcon />
            </summary>
            <p>{answer}</p>
          </details>
        );
      })}
    </div>
  );
}
