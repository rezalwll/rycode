"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import styles from "./ProjectDetail.module.css";

export function ProjectGallery({
  desktop,
  mobile,
  title,
  locale,
}: {
  desktop: string[];
  mobile: string[];
  title: string;
  locale: Locale;
}) {
  const fa = locale === "fa";
  const [phone, setPhone] = useState(!desktop.length);
  const [index, setIndex] = useState(0);
  const images = phone ? mobile : desktop;
  const strip = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const number = (value: number) =>
    value.toLocaleString(fa ? "fa-IR" : "en-US");
  const description = (i: number) =>
    fa ? `نمای ${number(i + 1)} از ${title}` : `${title}, view ${i + 1}`;

  function select(next: number) {
    const position = (next + images.length) % images.length;
    setIndex(position);
    const list = strip.current;
    const button = list?.children[position] as HTMLElement | undefined;
    if (list && button) {
      list.scrollTop =
        button.offsetTop - (list.clientHeight - button.offsetHeight) / 2;
      list.scrollLeft =
        button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2;
    }
  }

  const controls = images.length > 1 && (
    <div className={styles.controls} dir="ltr">
      <button
        type="button"
        aria-label={fa ? "نمای قبلی" : "Previous view"}
        onClick={() => select(index - 1)}
      >
        <ArrowLeft />
      </button>
      <span aria-live="polite">
        {number(index + 1)} / {number(images.length)}
      </span>
      <button
        type="button"
        aria-label={fa ? "نمای بعدی" : "Next view"}
        onClick={() => select(index + 1)}
      >
        <ArrowRight />
      </button>
    </div>
  );

  return (
    <section
      className={styles.gallery}
      id="project-views"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") select(index - 1);
        if (event.key === "ArrowRight") select(index + 1);
      }}
    >
      <div className={styles.wrap}>
        <div className={styles.bar}>
          <h2 id="project-gallery-title">
            {fa ? "نماهای پروژه" : "Project views"}
          </h2>
          <div className={styles.tools}>
            {!!desktop.length && !!mobile.length && (
              <div className={styles.controls}>
                <button
                  type="button"
                  aria-pressed={!phone}
                  onClick={() => {
                    setPhone(false);
                    select(0);
                  }}
                >
                  <Monitor />
                  {fa ? "دسکتاپ" : "Desktop"}
                </button>
                <button
                  type="button"
                  aria-pressed={phone}
                  onClick={() => {
                    setPhone(true);
                    select(0);
                  }}
                >
                  <Smartphone />
                  {fa ? "موبایل" : "Mobile"}
                </button>
              </div>
            )}
            {controls}
          </div>
        </div>
        <div className={styles.views} dir="ltr">
          <section
            className={styles.strip}
            ref={strip}
            aria-labelledby="project-gallery-title"
            data-lenis-prevent
          >
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                <Image
                  src={src}
                  alt={description(i)}
                  width={320}
                  height={180}
                  sizes="(max-width: 760px) max(86px, 23vw), (max-width: 1200px) 15vw, 190px"
                  unoptimized={!/^\/(?!\/|media\/)/.test(src)}
                />
              </button>
            ))}
          </section>
          <button
            type="button"
            className={styles.stage}
            aria-label={fa ? "بزرگ‌نمایی تصویر" : "Enlarge image"}
            onClick={() => dialog.current?.showModal()}
          >
            <span className={phone ? styles.phone : styles.laptop}>
              <span className={styles.deviceScreen}>
                <img
                  src={images[index]}
                  alt={description(index)}
                  loading="lazy"
                />
              </span>
            </span>
            <Maximize2 aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog
        className={styles.lightbox}
        ref={dialog}
        aria-label={title}
        data-lenis-prevent
      >
        <div className={styles.bar}>
          <button
            type="button"
            aria-label={fa ? "بستن" : "Close"}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          {controls}
        </div>
        <a href={images[index]} target="_blank" rel="noreferrer">
          <img src={images[index]} alt={description(index)} loading="lazy" />
        </a>
      </dialog>
    </section>
  );
}
