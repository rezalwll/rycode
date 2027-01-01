const portfolio = "/brand/portfolio";
const desktopCaptureSlugs = new Set([
  "agnia",
  "ara",
  "chidar",
  "didman",
  "mist",
  "notava",
  "parnian",
  "pooliva",
  "rokhnama",
  "roshdahang",
  "sabina",
  "tabara",
  "veloura",
  "zarvad",
]);

export function projectCapture(slug: string, mobile = false) {
  if (!mobile && slug === "rokhnama") {
    return `${portfolio}/desktop-views/rokhnama-fa.webp`;
  }
  return mobile
    ? `${portfolio}/${slug}/mobile/01.jpg`
    : `${portfolio}/desktop-views/${slug}.webp`;
}

// Only substitute the bundled first slide. Keep CMS uploads as supplied.
export function projectDesktopViews(slug: string, gallery: string[] = []) {
  const views = [...new Set(gallery)];
  if (
    desktopCaptureSlugs.has(slug) &&
    views[0] === `${portfolio}/${slug}/01.webp`
  ) {
    views[0] = projectCapture(slug);
  }
  return views;
}
