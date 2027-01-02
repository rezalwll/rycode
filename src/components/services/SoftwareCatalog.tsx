"use client";

import {
  Blocks,
  CalendarDays,
  Check,
  Globe2,
  LayoutDashboard,
  Monitor,
  Smartphone,
  Users,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { softwareServices } from "./software-copy";
import styles from "./SoftwareServicePage.module.css";

const examples = {
  web: {
    icon: Globe2,
    label: "تحت وب",
    title: "پرتال مشتریان",
    steps: ["ارسال درخواست", "بررسی کارشناس", "دریافت پاسخ"],
  },
  windows: {
    icon: Monitor,
    label: "ویندوز",
    title: "پردازش اسناد",
    steps: ["انتخاب فایل اکسل", "بررسی ردیف‌ها", "ذخیره در سیستم"],
  },
  android: {
    icon: Smartphone,
    label: "اندروید",
    title: "اپلیکیشن پیک",
    steps: ["دریافت سفارش", "ارسال بسته", "تأیید تحویل"],
  },
  crm: {
    icon: Users,
    label: "مدیریت مشتری",
    title: "پیگیری فروش",
    steps: ["ثبت مشتری", "تماس و مشاوره", "ارسال پیشنهاد"],
  },
  dashboard: {
    icon: LayoutDashboard,
    label: "داشبورد",
    title: "گزارش فروش",
    steps: ["انتخاب بازهٔ زمانی", "مقایسهٔ شعب", "دریافت گزارش"],
  },
  booking: {
    icon: CalendarDays,
    label: "رزرو و سفارش",
    title: "نوبت‌دهی آنلاین",
    steps: ["انتخاب زمان", "ثبت مشخصات", "ارسال کد رهگیری"],
  },
  platform: {
    icon: Blocks,
    label: "آموزش آنلاین",
    title: "سامانهٔ آموزشی",
    steps: ["ثبت‌نام در دوره", "مشاهدهٔ درس‌ها", "دریافت گواهی"],
  },
  automation: {
    icon: Workflow,
    label: "اتوماسیون",
    title: "درخواست خرید",
    steps: ["ثبت درخواست", "تأیید مدیر", "ارجاع به مالی"],
  },
};

function currentService() {
  return softwareServices.find(({ id }) => location.hash === "#software-" + id)
    ?.id;
}

export function SoftwareCatalog() {
  const [selected, setSelected] = useState<keyof typeof examples>(
    softwareServices[0].id,
  );

  useEffect(() => {
    function sync() {
      const id = currentService();
      if (id) setSelected(id);
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  function choose(id: keyof typeof examples) {
    setSelected(id);
    if (currentService()) history.replaceState(null, "", "#software-" + id);
  }

  return (
    <>
      <fieldset className={styles.options}>
        <legend className="sr-only">انتخاب نوع نرم‌افزار</legend>
        {softwareServices.map(({ id, title }) => {
          const { icon: Icon, label } = examples[id];
          return (
            <label key={id}>
              <input
                type="radio"
                id={`software-${id}`}
                name="software-type"
                value={id}
                aria-label={title}
                aria-controls={`software-panel-${id}`}
                checked={selected === id}
                onFocus={() => {
                  // Smooth navigation focuses the fragment without firing hashchange.
                  if (currentService() === id) setSelected(id);
                }}
                onChange={() => choose(id)}
              />
              <Icon size={24} aria-hidden />
              {label}
            </label>
          );
        })}
      </fieldset>
      {softwareServices.map(({ id, title, summary, details }) => {
        const demo = examples[id];
        return (
          <article
            key={id}
            id={`software-panel-${id}`}
            className={styles.panel}
            aria-labelledby={`software-title-${id}`}
            hidden={selected !== id}
          >
            <div>
              <h3 id={`software-title-${id}`}>{title}</h3>
              <p>{summary}</p>
              <ul aria-label="امکانات قابل اجرا" className={styles.featureList}>
                {details.map((detail) => (
                  <li key={detail}>
                    <Check size={16} aria-hidden />
                    <bdi>{detail}</bdi>
                  </li>
                ))}
              </ul>
              {id === "windows" && (
                <Link
                  data-secondary-action
                  href="/services/software/windows-software"
                >
                  جزئیات ساخت نرم‌افزار ویندوز
                </Link>
              )}
            </div>
            <figure className={styles.demo}>
              <figcaption>
                <demo.icon size={22} aria-hidden />
                <span>روند کار در</span>
                <strong>{demo.title}</strong>
              </figcaption>
              <ol>
                {demo.steps.map((step, index) => (
                  <li key={step}>
                    <span aria-hidden>
                      {index === 0 ? (
                        <Check size={16} />
                      ) : (
                        (index + 1).toLocaleString("fa-IR")
                      )}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </figure>
          </article>
        );
      })}
    </>
  );
}
