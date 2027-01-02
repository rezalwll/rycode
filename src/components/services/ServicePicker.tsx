"use client";

import { ChevronLeft } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";
import styles from "./ServicePicker.module.css";

type ServiceOption = {
  id: string;
  label: string;
  shortLabel: string;
  icon: ReactNode;
  title: string;
  preview?: ReactNode;
  summary: ReactNode;
  details: ReactNode;
};

export function ServicePicker({
  legend,
  items,
  anchorPrefix,
}: {
  legend: string;
  items: ServiceOption[];
  anchorPrefix?: string;
}) {
  const groupId = useId();
  const [selected, setSelected] = useState(items[0]?.id);

  useEffect(() => {
    if (!anchorPrefix) return;
    function openFromHash() {
      const match = items.find(
        ({ id }) => location.hash === "#" + anchorPrefix + id,
      );
      if (match) setSelected(match.id);
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("popstate", openFromHash);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("popstate", openFromHash);
    };
  }, [anchorPrefix, items]);

  function select(id: string) {
    setSelected(id);
    if (anchorPrefix) {
      history.replaceState(null, "", "#" + anchorPrefix + id);
    }
  }

  return (
    <div className={styles.typePicker}>
      {anchorPrefix &&
        items.map(({ id }) => (
          <span
            key={id}
            id={anchorPrefix + id}
            className={styles.anchor}
            tabIndex={-1}
            onFocus={() => {
              // Smooth scrolling focuses the fragment without firing hashchange.
              setSelected(id);
              document
                .getElementById(`${groupId}-choice-${id}`)
                ?.focus({ preventScroll: true });
            }}
          />
        ))}
      <fieldset className={styles.typeChoices}>
        <legend className="sr-only">{legend}</legend>
        {items.map(({ id, label, shortLabel, title, icon }) => (
          <label key={id} className={styles.typeChoice}>
            <input
              type="radio"
              id={`${groupId}-choice-${id}`}
              aria-label={title}
              name={groupId}
              value={id}
              checked={id === selected}
              onChange={() => select(id)}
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
        {items.map(({ id, icon, title, preview, summary, details }) => (
          <section
            key={id}
            id={`${groupId}-${id}`}
            aria-labelledby={`${groupId}-${id}-title`}
            data-active={id === selected}
            inert={id !== selected}
            className={styles.typePanel}
          >
            {preview}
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
