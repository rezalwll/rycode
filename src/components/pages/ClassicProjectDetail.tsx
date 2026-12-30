import {
  ArrowDownLeft,
  ArrowUpLeft,
  AudioLines,
  ChevronRight,
} from "lucide-react";
import { ProgressLink } from "@/components/ProgressLink";
import { RichContent } from "@/components/content/RichContent";
import { articleHeadings } from "@/lib/article";
import { localizedHref, type Locale } from "@/lib/i18n";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import { contentPath, type PublicContent } from "@/server/content";
import { ProjectVideo } from "./ProjectVideo";
import { ProjectGallery } from "./ProjectGallery";
import styles from "./ProjectDetail.module.css";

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
  const { title, project, summary, category, image, body } = content;
  const href = (path: string) => localizedHref(path, locale);
  const gallery = [...new Set(project?.gallery)].filter((src) => src !== image);
  const mobile = [...new Set(project?.mobileGallery)];
  const screens = [image, ...gallery, ...mobile]
    .filter((src): src is string => !!src)
    .slice(0, 3);
  const headings = articleHeadings(body).filter(
    (h) => h.level === 2 && h.title.trim(),
  );
  const facts = [
    { label: fa ? "حوزهٔ پروژه" : "Industry", value: project?.industry },
    { label: fa ? "خدمات" : "Services", value: category },
    { label: fa ? "کارفرما" : "Client", value: project?.client },
    {
      label: fa ? "سال اجرا" : "Year",
      value: project?.year?.toLocaleString(fa ? "fa-IR" : "en-US", {
        useGrouping: false,
      }),
    },
  ].filter((fact) => fact.value);

  return (
    <main className={styles.project} dir={fa ? "rtl" : "ltr"} lang={locale}>
      {!preview && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: title,
              description: summary,
              inLanguage: locale,
              url: absoluteUrl(href(contentPath(content))),
              author: { "@type": "Organization", name: content.author },
              ...(image && { image: absoluteUrl(image) }),
            }),
          }}
        />
      )}
      <section className={styles.hero}>
        <div className={styles.split}>
          <div className={styles.intro}>
            {preview && (
              <p>{fa ? "پیش‌نمایش خصوصی پروژه" : "Private project preview"}</p>
            )}
            <ProgressLink href={href("/work")} className={styles.back}>
              <ChevronRight size={17} aria-hidden="true" />
              {fa ? "پروژه‌های رایکد" : "RYCODE projects"}
            </ProgressLink>
            <h1 dir="auto">{title}</h1>
            {summary && <p dir="auto">{summary}</p>}
            {facts.length > 0 && (
              <dl className={styles.facts}>
                {facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd dir="auto">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {screens.length > 0 && (
            <div className={styles.screens} dir="ltr">
              {screens.map((src, index) => (
                <div className={styles.screen} key={src + index}>
                  <span aria-hidden="true" />
                  <img
                    src={src}
                    alt={index === 0 ? content.imageAlt || title : ""}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {project?.video && (
        <section className={styles.film} aria-labelledby="project-film-title">
          <div className={styles.split}>
            <div className={styles.filmTitle}>
              <AudioLines aria-hidden="true" size={46} strokeWidth={2.2} />
              <h2 id="project-film-title">
                {fa ? "معرفی پروژه" : "Project video"}
              </h2>
              <p dir="auto">{title}</p>
            </div>
            <ProjectVideo
              key={project.video}
              src={project.video}
              poster={project.videoPoster || image || undefined}
              label={
                fa ? `پخش ویدیوی معرفی ${title}` : `Play ${title} project video`
              }
            />
          </div>
        </section>
      )}
      {!!body.content?.length && (
        <article className={styles.story} aria-labelledby="project-story-title">
          <div className={styles.storyTitle}>
            <h2 id="project-story-title">
              {fa ? "دربارهٔ پروژه" : "About the project"}
            </h2>
            {headings.length > 1 && (
              <nav aria-labelledby="project-story-title">
                {headings.map((h) => (
                  <a key={h.id} href={"#" + h.id}>
                    {h.title}
                    <ArrowDownLeft size={18} aria-hidden="true" />
                  </a>
                ))}
              </nav>
            )}
          </div>
          <div className={styles.body}>
            <RichContent document={body} locale={locale} headingOffset={1} />
          </div>
        </article>
      )}
      {(gallery.length > 0 || mobile.length > 0) && (
        <ProjectGallery
          key={content.id}
          desktop={gallery}
          mobile={mobile}
          title={title}
          locale={locale}
        />
      )}
      <div className={styles.end}>
        <ProgressLink
          href={href(
            "/contact?service=" +
              encodeURIComponent(content.serviceId || content.slug),
          )}
          className={styles.contact}
        >
          {fa ? "درباره پروژه‌ات حرف بزنیم" : "Discuss your project"}
          <ArrowUpLeft aria-hidden="true" size={20} />
        </ProgressLink>
      </div>
    </main>
  );
}
