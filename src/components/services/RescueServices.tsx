"use client";

import { ChevronLeft } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import styles from "./ProjectRescuePage.module.css";

type Service = {
  id: string;
  title: string;
  label: string;
  icon: ReactNode;
  panel: ReactNode;
};

export function RescueServices({ items }: { items: Service[] }) {
  const [selected, setSelected] = useState(items[0].id);

  useEffect(() => {
    function syncFragment() {
      const match = items.find(({ id }) => location.hash === "#" + id);
      if (match) setSelected(match.id);
    }
    syncFragment();
    window.addEventListener("hashchange", syncFragment);
    window.addEventListener("popstate", syncFragment);
    return () => {
      window.removeEventListener("hashchange", syncFragment);
      window.removeEventListener("popstate", syncFragment);
    };
  }, [items]);

  return (
    <div className={styles.explorer}>
      <fieldset className={styles.choices}>
        <legend className="sr-only">انتخاب خدمت برای پروژه</legend>
        {items.map(({ id, title, label, icon }) => (
          <label key={id}>
            <input
              type="radio"
              id={id}
              name="rescue-service"
              value={id}
              aria-label={title}
              aria-controls={`rescue-panel-${id}`}
              checked={selected === id}
              onFocus={() => {
                // In-page smooth scrolling focuses the target without a hashchange.
                if (location.hash === "#" + id) setSelected(id);
              }}
              onChange={() => {
                setSelected(id);
                history.replaceState(null, "", "#" + id);
              }}
            />
            <span className={styles.choiceIcon}>{icon}</span>
            <span className={styles.fullLabel}>{title}</span>
            <span className={styles.shortLabel}>{label}</span>
            <ChevronLeft size={17} aria-hidden />
          </label>
        ))}
      </fieldset>
      {items.map(({ id, panel }) => (
        <article
          key={id}
          className={styles.panel}
          id={`rescue-panel-${id}`}
          aria-labelledby={`rescue-title-${id}`}
          hidden={id !== selected}
        >
          {panel}
        </article>
      ))}
    </div>
  );
}
