import { ArrowDownLeft, AudioLines } from "lucide-react";
import { ProgressLink } from "@/components/ProgressLink";
import { RichContent } from "@/components/content/RichContent";
import { projectDesktopViews } from "@/lib/project-captures";
import { articleHeadings } from "@/lib/article";
import { localizedHref, type Locale } from "@/lib/i18n";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import { contentPath, type PublicContent } from "@/server/content";
import { ProjectVideo } from "./ProjectVideo";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectHero } from "./ProjectHero";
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
  const { title, project, summary, image, body } = content;
  const href = (path: string) => localizedHref(path, locale);
  const desktop = projectDesktopViews(content.slug, project?.gallery);
  const gallery = desktop.filter((src) => src !== image);
  const mobile = [...new Set(project?.mobileGallery)];
  const headings = articleHeadings(body).filter(
    (h) => h.level === 2 && h.title.trim(),
  );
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
      <ProjectHero
        content={content}
        locale={locale}
        desktop={desktop}
        mobile={mobile}
        preview={preview}
      />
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
      {(gallery.length > 0 || mobile.length > 0) && (
        <ProjectGallery
          key={content.id}
          desktop={gallery}
          mobile={mobile}
          title={title}
          locale={locale}
        />
      )}
      {(summary || !!body.content?.length) && (
        <article className={styles.story} aria-labelledby="project-story-title">
          <div className={styles.storyTitle}>
            <h2 id="project-story-title">
              {fa ? "درباره پروژه" : "About the project"}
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
            {summary && (
              <p className={styles.storySummary} dir="auto">
                {summary}
              </p>
            )}
            {!!body.content?.length && (
              <RichContent document={body} locale={locale} headingOffset={1} />
            )}
          </div>
        </article>
      )}
      <div className={styles.end}>
        <ProgressLink
          href={href(
            "/contact?service=" +
              encodeURIComponent(content.serviceId || content.slug),
          )}
          data-fill-button
        >
          {fa ? "درباره پروژه‌ات حرف بزنیم" : "Discuss your project"}
        </ProgressLink>
      </div>
    </main>
  );
}
