"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRightLeft,
  BrushCleaning,
  ChartColumn,
  Check,
  Database,
  FileSpreadsheet,
  ListChecks,
  Sheet,
  TimerReset,
  Wrench,
} from "lucide-react";
import { SalesPreview, SampleTable } from "./DataReportDemo";
import { dataServices } from "./data-tools-copy";
import styles from "./DataToolsPage.module.css";

const choices = {
  "custom-excel": [FileSpreadsheet, "اکسل اختصاصی"],
  "excel-repair": [Wrench, "اصلاح اکسل"],
  "data-cleanup": [BrushCleaning, "پاک‌سازی داده"],
  dashboards: [ChartColumn, "داشبورد"],
  "report-automation": [TimerReset, "گزارش خودکار"],
  "data-transfer": [ArrowRightLeft, "انتقال داده"],
  "business-tools": [ListChecks, "ثبت اطلاعات"],
  "data-sources": [Database, "ترکیب منابع"],
} as const;

export function DataCatalog({ inquiryHref }: { inquiryHref: string }) {
  const [selected, setSelected] = useState<(typeof dataServices)[number]["id"]>(
    dataServices[0].id,
  );

  useEffect(() => {
    function syncHash() {
      const service = dataServices.find(({ id }) => location.hash === "#" + id);
      if (service) setSelected(service.id);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <>
      <fieldset className={styles.choices}>
        <legend className="sr-only">انتخاب خدمت برای دیدن نمونهٔ خروجی</legend>
        {dataServices.map(({ id, title }) => {
          const [Icon, label] = choices[id];
          return (
            <label key={id}>
              <input
                type="radio"
                name="data-tool"
                value={id}
                checked={id === selected}
                aria-label={title}
                aria-controls={`preview-${id}`}
                onChange={() => {
                  setSelected(id);
                  history.replaceState(history.state, "", "#" + id);
                }}
              />
              <span className={styles.symbol}>
                <Icon size={22} aria-hidden />
              </span>
              {label}
            </label>
          );
        })}
      </fieldset>
      <div className={styles.outputs}>
        {dataServices.map((service) => {
          const { id, title, text, points, output } = service;
          return (
            <div key={id}>
              {/* Smooth in-page navigation focuses the target without firing hashchange. */}
              <span
                className={styles.anchor}
                id={id}
                tabIndex={-1}
                onFocus={() => setSelected(id)}
              />
              <article
                className={styles.service}
                hidden={selected !== id}
                id={`preview-${id}`}
                aria-labelledby={`${id}-title`}
              >
                <div className={styles.serviceCopy}>
                  <h3 id={`${id}-title`}>{title}</h3>
                  <p>{text}</p>
                  <ul role="list">
                    {points.map((point) => (
                      <li key={point}>
                        <Check size={17} aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`${inquiryHref}#project-inquiry`}
                    data-fill-button
                  >
                    درخواست بررسی پروژه
                  </Link>
                </div>
                <figure className={styles.sample}>
                  <figcaption>
                    <Sheet size={20} aria-hidden />
                    {output}
                    <small>نمونه</small>
                  </figcaption>
                  <div className={styles.sampleBody}>
                    {"rows" in service ? (
                      <SampleTable
                        columns={service.columns}
                        rows={service.rows}
                        flagged={
                          "flagged" in service ? service.flagged : undefined
                        }
                      />
                    ) : (
                      <SalesPreview />
                    )}
                  </div>
                </figure>
              </article>
            </div>
          );
        })}
      </div>
    </>
  );
}
