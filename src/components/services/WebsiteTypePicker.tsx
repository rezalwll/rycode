"use client";

import { ChevronLeft } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import styles from "./WebsiteTypePicker.module.css";

type SiteType = {
  id: string;
  label: string;
  shortLabel: string;
  icon: ReactNode;
  title: string;
  summary: ReactNode;
  details: ReactNode;
};

export function WebsiteTypePicker({ items }: { items: SiteType[] }) {
  const groupId = useId();
  const [selected, setSelected] = useState(items[0]?.id);

  return (
    <div className={styles.typePicker}>
      <fieldset className={styles.typeChoices}>
        <legend className="sr-only">نوع سایت</legend>
        {items.map(({ id, label, shortLabel, title, icon }) => (
          <label key={id} className={styles.typeChoice}>
            <input
              type="radio"
              aria-label={title}
              name={groupId}
              value={id}
              checked={id === selected}
              onChange={() => setSelected(id)}
              aria-controls={`${groupId}-${id}`}
            />
            <span className={styles.choiceIcon}>{icon}</span>
            <span className={styles.fullLabel}>{label}</span>
            <span className={styles.shortLabel}>{shortLabel}</span>
            <ChevronLeft
              size={16}
              className={styles.choiceArrow}
              aria-hidden="true"
            />
          </label>
        ))}
      </fieldset>
      <div className={styles.typeStage}>
        {items.map(({ id, icon, title, summary, details }) => (
          <section
            key={id}
            id={`${groupId}-${id}`}
            aria-labelledby={`${groupId}-${id}-title`}
            data-active={id === selected}
            inert={id !== selected}
            className={styles.typePanel}
          >
            <div className={styles.summary}>
              <h3 id={`${groupId}-${id}-title`}>
                <span className={styles.badge}>{icon}</span>
                {title}
              </h3>
              {summary}
            </div>
            <div className={styles.details}>{details}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
