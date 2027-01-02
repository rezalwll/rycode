import Image from "next/image";
import Link from "next/link";
import { ActionBannerArt } from "@/components/content/ActionBannerArt";
import { serviceCards } from "@/content/service-cards";
import type { Service } from "@/content/services";
import { localizedHref, type Locale } from "@/lib/i18n";
import { projectCapture } from "@/lib/project-captures";
import { automationServiceId, canonicalServiceId } from "@/lib/service-routes";
import {
  ChannelCapabilities,
  ChannelProcess,
  ChannelReveals,
} from "./ChannelServicesMotion";
import styles from "./ChannelServicesPage.module.css";

function ProjectPanorama() {
  const screens = [
    { slug: "mist", frame: styles.leftScreen },
    { slug: "didman", frame: styles.rightScreen },
    { slug: "rokhnama", frame: styles.centerScreen },
    { slug: "chidar", frame: styles.leftPhone, mobile: true },
    { slug: "agnia", frame: styles.rightPhone, mobile: true },
  ];
  return (
    <div className={styles.panorama} aria-hidden="true" dir="ltr">
      <div className={styles.screens}>
        {screens.map(({ slug, frame, mobile }) => (
          <div className={frame} key={slug}>
            <Image
              src={projectCapture(slug, mobile)}
              alt=""
              fill
              sizes={
                mobile
                  ? "(max-width: 809px) 20vw, 10vw"
                  : "(max-width: 809px) 76vw, 41vw"
              }
              fetchPriority={slug === "rokhnama" ? "high" : "auto"}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({
  title,
  note,
  id,
}: {
  title: string;
  note?: string;
  id: string;
}) {
  return (
    <div className={styles.sectionHeading} data-channel-reveal="rise">
      <div>
        <h2 className={styles.sectionTitle} id={id}>
          {title}
        </h2>
      </div>
      {note && <p className={styles.headingNote}>{note}</p>}
    </div>
  );
}

export function ChannelServicesPage({
  locale,
  services,
}: {
  locale: Locale;
  services: Service[];
}) {
  const fa = locale === "fa";
  const href = (path: string) => localizedHref(path, locale);
  const numbering = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
  const items = services.map((service, index) => {
    const categoryId = canonicalServiceId(service.id);
    const homeCard = serviceCards.find(
      (card) => card.categoryId === categoryId,
    );
    return {
      id: service.id,
      title: service.title[locale],
      summary: service.summary[locale],
      scope: service.scope[locale],
      tags: service.tags.map((tag) => tag[locale]),
      image:
        categoryId === automationServiceId
          ? "/brand/channel-services/bot-workflow.webp"
          : homeCard?.image || service.artwork || service.image,
      href: href("/services/" + service.id),
      number: numbering.format(index + 1),
    };
  });
  const detailLabel = fa ? "جزئیات خدمت" : "Service details";
  const contactLabel = fa ? "درباره پروژه‌ات بگو" : "Discuss a project";

  return (
    <main
      id="channel-services"
      className={styles.page}
      lang={locale}
      dir={fa ? "rtl" : "ltr"}
    >
      <section aria-labelledby="channel-title">
        <div className={`${styles.inner} ${styles.heroInner}`}>
          <div>
            <p className={styles.eyebrow}>
              {fa ? "خدمات رایکد" : "RYCODE services"}
            </p>
            <h1 className={styles.heroTitle} id="channel-title">
              {fa ? "از ایده،" : "Good ideas."}
              <br />
              {fa ? "تا " : "Built to "}
              <span>{fa ? "یک قدم جلوتر" : "go further."}</span>
            </h1>
          </div>
          <div>
            <p className={styles.heroNote}>
              {fa
                ? "از طراحی سایت و ساخت نرم‌افزار تا خودکارسازی کارهای روزمره، کنارتیم تا قدم بعدی کسب‌وکارت رو برداری."
                : "From designing your website to building custom software and automating daily tasks, we help you take the next step."}
            </p>
            <div className={styles.heroActions}>
              <Link data-fill-button href={href("/contact")}>
                {contactLabel}
              </Link>
              {items.length > 0 && (
                <a data-secondary-action href="#services-list">
                  {fa ? "کشف خدمات" : "Our services"}
                </a>
              )}
            </div>
          </div>
        </div>
        <ProjectPanorama />
      </section>
      {items.length > 0 && (
        <section
          className={styles.capabilitySection}
          id="services-list"
          aria-labelledby="channel-capability-title"
        >
          <div className={styles.inner}>
            <SectionHeading
              title={fa ? "از کجا شروع کنیم؟" : "Where do we start?"}
              note={
                fa
                  ? "یک خدمت رو انتخاب کن تا جزئیاتش رو ببینی."
                  : "Select a service to see what’s included."
              }
              id="channel-capability-title"
            />
            <ChannelCapabilities services={items} detailLabel={detailLabel} />
          </div>
        </section>
      )}
      <section
        className={styles.process}
        aria-labelledby="channel-process-title"
      >
        <div className={styles.inner}>
          <SectionHeading
            title={fa ? "پروژه چطور پیش می‌رود؟" : "How a project runs"}
            note={
              fa
                ? "از شناخت نیاز تا تحویل پروژه و پشتیبانی پس از آن"
                : "From discussing requirements to delivery and ongoing support"
            }
            id="channel-process-title"
          />
          <ChannelProcess locale={locale} />
        </div>
      </section>
      <section
        className={styles.callToAction}
        aria-labelledby="channel-project-title"
      >
        <div
          className={styles.callToActionPanel}
          data-channel-reveal="zoom"
          data-action-banner="quiet"
          data-closing-banner="standard"
        >
          <h2 className={styles.heroTitle} id="channel-project-title">
            <span>{fa ? "ایده‌ای داری؟" : "Have an idea?"}</span>
            <br />
            {fa ? "با هم شروع کنیم" : "Let’s get started"}
          </h2>
          <Link data-fill-button href={href("/contact")}>
            {contactLabel}
          </Link>
          <ActionBannerArt />
        </div>
      </section>
      <ChannelReveals />
    </main>
  );
}
