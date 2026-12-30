import { listPublishedContent } from "@/server/content";
import { getTranslations } from "@/lib/i18n-server";
import { WorkWorkSection } from "@/components/pages/WorkWorkSection";
import { BlogBlogSection } from "@/components/pages/BlogBlogSection";
import { DisclosureIcon } from "./DisclosureIcon";
import styles from "./Content.module.css";
import blogStyles from "@/components/pages/BlogListing.module.css";
import type { ContentKind } from "@/generated/prisma/client";
import { ProgressLink as Link } from "@/components/ProgressLink";
import {
  listingParams,
  listingHref,
  type ListingSearchParams,
} from "@/lib/listing-params";

export async function PublishedListing({
  kind,
  searchParams: rawParams = {},
  emptyProjects = null,
}: {
  kind: Extract<ContentKind, "ARTICLE" | "PROJECT">;
  searchParams?: ListingSearchParams;
  emptyProjects?: React.ReactNode;
}) {
  const { locale, href } = await getTranslations();
  const filters = listingParams(rawParams);
  const { page } = filters;
  const options = {
    page,
    search: filters.q,
    category: filters.category,
  };
  const fa = locale === "fa";
  if (kind === "PROJECT") {
    const work = { ...options, projectPlacement: "work" as const };
    let { items } = await listPublishedContent(kind, locale, work);
    if (!filters.q && !filters.category && !items.length) {
      // Link to the published Persian pages until there is an English catalog.
      if (!fa) ({ items } = await listPublishedContent(kind, "fa", work));
      if (!items.length) return emptyProjects;
    }
    return items.length ? (
      <WorkWorkSection items={items} />
    ) : (
      <p className={styles.empty}>
        {fa ? "پروژه‌ای با این مشخصات پیدا نشد" : "No matching projects found"}
      </p>
    );
  }
  const result = await listPublishedContent(kind, locale, options);
  const pagination =
    result.total > 12 || page > 1 ? (
      <nav
        className={blogStyles.pagination}
        aria-label={fa ? "صفحه‌بندی" : "Pagination"}
      >
        {page > 1 && (
          <Link
            data-fill-button
            rel="prev"
            href={href(listingHref(kind, page - 1, filters))}
          >
            {fa ? "قبلی" : "Previous"}
          </Link>
        )}
        <span aria-current="page">
          {page.toLocaleString(fa ? "fa-IR" : "en-US")}
        </span>
        {page * 12 < result.total && (
          <Link
            data-fill-button
            rel="next"
            href={href(listingHref(kind, page + 1, filters))}
          >
            {fa ? "بعدی" : "Next"}
          </Link>
        )}
      </nav>
    ) : null;
  return (
    <BlogBlogSection
      items={result.items}
      pagination={pagination}
      filters={
        <details
          className={blogStyles.filters}
          open={Boolean(filters.q || filters.category)}
        >
          <summary>
            {fa ? "جست‌وجو در مقاله‌ها" : "Search articles"}
            <DisclosureIcon />
          </summary>
          <form className={blogStyles.search} action={href("/blog")}>
            <input
              type="search"
              name="q"
              dir={fa ? "rtl" : "ltr"}
              aria-label={fa ? "جست‌وجو در مقاله‌ها" : "Search articles"}
              placeholder={fa ? "جست‌وجو در مقاله‌ها…" : "Search articles…"}
              defaultValue={filters.q}
              maxLength={100}
            />
            <button data-fill-button>{fa ? "جست‌وجو" : "Search"}</button>
            {(filters.q || filters.category) && (
              <Link href={href("/blog")}>
                {fa ? "پاک کردن فیلترها" : "Clear filters"}
              </Link>
            )}
          </form>
        </details>
      }
    />
  );
}
