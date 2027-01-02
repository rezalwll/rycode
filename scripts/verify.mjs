import { readFile, writeFile, readdir } from "node:fs/promises";
import { load } from "cheerio";
import { specialtyServices } from "../src/content/specialty-services.ts";
import { businessGuides } from "../src/content/business-guides.ts";
import { legacyArticleDates } from "../src/content/legacy-article-dates.ts";
import { services } from "../src/content/services.ts";
import { localizedHref } from "../src/lib/service-routes.ts";
const base = process.env.VERIFY_URL || "http://127.0.0.1:3014";
const referenceRoutes = JSON.parse(
  await readFile(".reference/routes.json", "utf8"),
);
const publicRoutes = [
  ...referenceRoutes,
  "/about",
  "/services",
  "/privacy",
  "/terms",
  ...services.map(({ id }) => "/services/" + id),
  ...specialtyServices.map(({ slug }) => "/services/" + slug),
  ...businessGuides.map(({ slug }) => "/blog/" + slug),
  "/this-page-does-not-exist",
];
const routes = new Set(publicRoutes.flatMap((route) =>
  ["fa", "en"].map((locale) => localizedHref(route, locale)),
));
// Include current CMS pages alongside the fixed routes and expected 404s.
const sitemap = await fetch(base + "/sitemap.xml");
if (!sitemap.ok) throw new Error(`Sitemap: HTTP ${sitemap.status}`);
const xml = load(await sitemap.text(), { xml: true });
for (const loc of xml("loc").toArray())
  routes.add(new URL(xml(loc).text()).pathname);
const unavailableEnglish = new Set(specialtyServices
  .filter(({ slug }) => slug !== "windows-software-development")
  .map(({ slug }) => localizedHref("/services/" + slug, "en")));
const results = [],
  errors = [],
  assets = new Set(),
  links = new Set(),
  idsByRoute = new Map();
function fragmentId(hash) {
  const fragment = hash.slice(1);
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
}
for (const asset of JSON.parse(
  await readFile(".reference/assets.json", "utf8"),
))
  assets.add(asset.local);
for (const route of routes) {
  const response = await fetch(base + route);
  const html = await response.text();
  const $ = load(html);
  const expected =
    /\/(404|this-page-does-not-exist)$/.test(route) ||
    Object.keys(legacyArticleDates).some(
      (slug) => route === "/blog/" + slug || route === "/en/blog/" + slug,
    ) ||
    unavailableEnglish.has(route)
      ? 404
      : 200;
  if (response.status !== expected)
    errors.push(`${route}: HTTP ${response.status}`);
  if (!$("body").text().trim()) errors.push(`${route}: empty page`);
  const ids = new Set();
  $("[id]").each((_, element) => {
    const id = $(element).attr("id");
    if (!id) return;
    if (ids.has(id)) errors.push(`${route}: duplicate id #${id}`);
    ids.add(id);
  });
  $("[aria-controls]").each((_, element) => {
    for (const id of $(element).attr("aria-controls").trim().split(/\s+/)) {
      if (!ids.has(id))
        errors.push(`${route}: missing controlled element #${id}`);
    }
  });
  if (
    $("img,video,source")
      .toArray()
      .some((e) => /^https?:/.test($(e).attr("src") || ""))
  )
    errors.push(`${route}: remote media source`);
  if (
    $("script[src]")
      .toArray()
      .some((e) => !$(e).attr("src").startsWith("/_next/"))
  )
    errors.push(`${route}: non-local runtime`);
  $("a[href]").each((_, e) => {
    const href = $(e).attr("href");
    if (href.startsWith("#") && href.length > 1 && !ids.has(fragmentId(href)))
      errors.push(`${route}: missing local anchor ${href}`);
    if (/^\/(assets|brand|fonts)\//.test(href)) assets.add(href);
    else if (href.startsWith("/")) links.add(href);
  });
  for (const match of html.replaceAll(/%2f/gi, "/").matchAll(
    /\/(?:assets|brand|fonts)\/[\w./-]+\.(?:avif|png|jpe?g|webp|svg|mp4|woff2|ttf)/g,
  ))
    assets.add(match[0]);
  idsByRoute.set(route, ids);
  results.push({
    route,
    status: response.status,
    title: $("title").text(),
    images: $("img").length,
  });
}
for (const href of links) {
  const u = new URL(href, base);
  if (!routes.has(u.pathname)) errors.push(`Unimplemented link: ${href}`);
  else if (u.hash && !idsByRoute.get(u.pathname).has(fragmentId(u.hash)))
    errors.push(`Missing anchor: ${href}`);
}
for (const asset of assets) {
  const response = await fetch(base + asset, { method: "HEAD" });
  if (!response.ok) errors.push(`${asset}: HTTP ${response.status}`);
}
async function files(dir) {
  const output = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === "generated") continue;
    const path = dir + "/" + entry.name;
    output.push(...(entry.isDirectory() ? await files(path) : [path]));
  }
  return output;
}
for (const path of await files("src")) {
  const source = await readFile(path, "utf8");
  const safeJsonLd =
    [
      "src/components/StructuredData.tsx",
      "src/components/content/ContentDetail.tsx",
      "src/components/blog/ArticleDetail.tsx",
      "src/components/pages/ClassicProjectDetail.tsx",
    ].includes(path) &&
    source.includes('type="application/ld+json"') &&
    /dangerouslySetInnerHTML=\{\{\s*__html: jsonLd\(/.test(source) &&
    source.match(/dangerouslySetInnerHTML/g)?.length === 1;
  const safeHighlightedCode =
    path === "src/components/blog/CodeBlock.tsx" &&
    source.includes("hljs.highlight(code,");
  const safeLayoutBootstraps =
    ["src/app/layout.tsx", "src/app/global-not-found.tsx"].includes(path) &&
    source.includes('import { initializeTheme } from "@/lib/theme-preference";') &&
    !source
      .replace('<script dangerouslySetInnerHTML={{ __html: initializeTheme }} />', "")
      .replace('<script dangerouslySetInnerHTML={{ __html: initializeProjectScroll }} />', "")
      .includes("dangerouslySetInnerHTML");
  if (
    (source.includes("dangerouslySetInnerHTML") &&
      !safeJsonLd &&
      !safeHighlightedCode &&
      !safeLayoutBootstraps) ||
    /<iframe|eval\(/.test(source)
  )
    errors.push(`Unacceptable runtime markup: ${path}`);
}
const result = {
  checkedAt: new Date().toISOString(),
  base,
  routes: results,
  localAssetsChecked: assets.size,
  internalLinksChecked: links.size,
  errors,
};
await writeFile(
  ".reference/technical-verification.json",
  JSON.stringify(result, null, 2),
);
console.log(
  JSON.stringify(
    { routes: results.length, assets: assets.size, links: links.size, errors },
    null,
    2,
  ),
);
if (errors.length) process.exitCode = 1;
