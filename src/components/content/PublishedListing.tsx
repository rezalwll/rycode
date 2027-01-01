import { listPublishedContent } from "@/server/content";
import { getTranslations } from "@/lib/i18n-server";
import { WorkWorkSection } from "@/components/pages/WorkWorkSection";
import styles from "./Content.module.css";
import { listingParams, type ListingSearchParams } from "@/lib/listing-params";

export async function PublishedListing({
  searchParams: rawParams = {},
  emptyProjects = null,
}: {
  searchParams?: ListingSearchParams;
  emptyProjects?: React.ReactNode;
}) {
  const { locale } = await getTranslations();
  const filters = listingParams(rawParams);
  const fa = locale === "fa";
  const work = {
    page: filters.page,
    search: filters.q,
    category: filters.category,
    projectPlacement: "work" as const,
  };
  let { items } = await listPublishedContent("PROJECT", locale, work);
  if (!filters.q && !filters.category && !items.length) {
    // Link to the published Persian pages until there is an English catalog.
    if (!fa) ({ items } = await listPublishedContent("PROJECT", "fa", work));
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
