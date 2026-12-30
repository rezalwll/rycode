import { LineTrace } from "@/components/LineTrace";
import { ProgressLink } from "@/components/ProgressLink";
import { ProjectReveal } from "@/components/ProjectReveal";
import { ProjectVideo } from "./ProjectVideo";
import { RichContent } from "@/components/content/RichContent";
import { localizedHref, type Locale } from "@/lib/i18n";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import { contentPath, type PublicContent } from "@/server/content";
import { referenceStyles } from "@/styles/reference-styles";
import styles from "./Work.module.css";

const frameStars = [
  "framer-ntstlc",
  "framer-5ky9c1 hidden-1xydt6v",
  "framer-1cv6bak",
];
const frameLines = [
  ["framer-128jpv2", "framer-1qzr8va", "x", 1094],
  ["framer-120dbed", "framer-tyw5yv", "y", 2409],
  ["framer-1qyk8s3 hidden-1xydt6v", "framer-1uo4s77", "y", 2409],
  ["framer-kp5642", "framer-1b8kjhv", "y", 2409],
] as const;
export function ClassicProjectDetail({
  content,
  locale,
  preview = false,
}: {
  content: PublicContent;
  locale: Locale;
  preview?: boolean;
}) {
  const fa = locale === "fa";
  const title = content.title;
  const video = content.project?.video;
  const poster = content.project?.videoPoster || content.image || undefined;
  const gallery = Array.from(new Set(content.project?.gallery ?? [])).filter(
    (image) => image !== content.image && (!video || image !== poster),
  );
  const facts = [
    {
      label: fa ? "سال اجرا" : "Year",
      value: content.project?.year?.toLocaleString(fa ? "fa-IR" : "en-US", {
        useGrouping: false,
      }),
    },
    { label: fa ? "کارفرما" : "Client", value: content.project?.client },
    { label: fa ? "حوزه پروژه" : "Industry", value: content.category },
  ].filter((fact) => fact.value);
  const href = (path: string) => localizedHref(path, locale);
  const projectUrl = absoluteUrl(href(contentPath(content)));
  return (
    <main
      data-framer-root=""
      className="framer-KWZQu framer-A8dYT framer-i30eY framer-OQzud framer-1jK3j framer-ge77Z framer-CkNQH framer-9qjuV framer-np2452 contents!"
      style={referenceStyles.s430a37b031}
    >
      {!preview && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: title,
              description: content.summary,
              inLanguage: locale,
              url: projectUrl,
              author: { "@type": "Organization", name: content.author },
              ...(content.image && { image: absoluteUrl(content.image) }),
            }),
          }}
        />
      )}
      <section className="framer-1ucgqp2" data-framer-name="Details Section">
        <div
          className={`framer-14hxjb7 ${styles.detailFrame}`}
          data-project-frame
        >
          {frameStars.map((className) => (
            <div key={className} className={className} aria-hidden="true" />
          ))}
          {frameLines.map(([track, segment, axis, distance]) => (
            <div
              key={track}
              className={track}
              data-border="true"
              aria-hidden="true"
            >
              <LineTrace className={segment} axis={axis} distance={distance} />
            </div>
          ))}
          <div className="framer-pfj9x8" data-framer-name="Content">
            {preview && (
              <p className={styles.classicPreview}>
                {fa ? "پیش‌نمایش خصوصی پروژه" : "Private project preview"}
              </p>
            )}
            <div
              className={`framer-s20ky4 ${styles.classicIntro}`}
              data-framer-name="Title & Image"
            >
              <div className="framer-1xkf4yz" data-framer-name="Title & Text">
                <div className="framer-ywyqyr">
                  <ProjectReveal className="framer-1hus8nl">
                    <h1
                      className="framer-text framer-styles-preset-eiwrr4"
                      dir="auto"
                    >
                      {title}
                    </h1>
                  </ProjectReveal>
                  {content.summary && (
                    <ProjectReveal className="framer-1ps20o6" delay={100}>
                      <p className={styles.classicLead} dir="auto">
                        {content.summary}
                      </p>
                    </ProjectReveal>
                  )}
                </div>
                <ProjectReveal className="framer-rjhajs" delay={200}>
                  {facts.length > 0 && (
                    <dl className={styles.classicFacts}>
                      {facts.map(({ label, value }) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <div className={styles.classicActions}>
                    {gallery.length > 0 && (
                      <a
                        className={styles.classicContact}
                        href="#project-views"
                      >
                        {fa ? "دیدن تصاویر پروژه" : "View project images"}
                      </a>
                    )}
                    <ProgressLink
                      href={href("/work")}
                      className="framer-obWCA framer-9qjuV framer-Bq5uF framer-18sfddm framer-v-2zyqfl framer-1fsrsxu"
                      data-border="true"
                      style={referenceStyles.sefb31b9496}
                    >
                      <span
                        className="framer-14jkp0r"
                        style={referenceStyles.sdb4e5c5446}
                      >
                        <span
                          className="framer-text framer-styles-preset-12928c1"
                          style={referenceStyles.s2a1463207d}
                        >
                          {fa ? "مشاهدهٔ همهٔ پروژه‌ها" : "View all projects"}
                        </span>
                      </span>
                      <span className="framer-1glyh7l" aria-hidden="true">
                        <span
                          className="framer-1oado6a"
                          style={referenceStyles.se4c6f5b37c}
                        />
                      </span>
                    </ProgressLink>
                  </div>
                </ProjectReveal>
              </div>
              {(video || content.image) && (
                <figure className={styles.classicHeroMedia}>
                  {video ? (
                    <>
                      <ProjectVideo
                        src={video}
                        poster={poster}
                        playText={fa ? "پخش ویدیو" : "Play video"}
                        label={
                          fa
                            ? `ویدیوی معرفی ${title}`
                            : `${title} project video`
                        }
                      />
                      <figcaption>
                        {fa ? "ویدیوی معرفی پروژه" : "Project video"}
                      </figcaption>
                    </>
                  ) : (
                    content.image && (
                      <img
                        className={styles.classicImage}
                        src={content.image}
                        alt={content.imageAlt}
                        fetchPriority="high"
                        decoding="async"
                      />
                    )
                  )}
                </figure>
              )}
            </div>
            {gallery.length > 0 && (
              <section
                id="project-views"
                className={styles.classicContentSection}
                aria-labelledby="project-views-title"
              >
                <h2 id="project-views-title">
                  {fa ? "نماهای پروژه" : "Project images"}
                </h2>
                <div className={styles.classicGallery}>
                  {gallery.map((image, index) => (
                    <a
                      key={image}
                      href={image}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.classicGalleryLink}
                    >
                      <img
                        className={styles.classicImage}
                        src={image}
                        alt={
                          fa
                            ? `باز کردن نمای ${index + 1} از ${title}`
                            : `Open ${title} image ${index + 1}`
                        }
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                  ))}
                </div>
              </section>
            )}
            <article
              className={`${styles.classicContentSection} ${styles.classicBody}`}
            >
              <h2>{fa ? "درباره پروژه" : "About the project"}</h2>
              <RichContent
                document={content.body}
                locale={locale}
                headingOffset={1}
              />
              <ProgressLink
                href={href(
                  "/contact?service=" +
                    encodeURIComponent(content.serviceId || content.slug),
                )}
                data-fill-button
                className={styles.classicContact}
              >
                {fa ? "درباره پروژه‌ات حرف بزنیم" : "Discuss your project"}
              </ProgressLink>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
