import Script from "next/script";
import { getTranslations } from "@/lib/i18n-server";
import type { Metadata } from "next";
import "./globals.css";
import "./brand.css";
import "./hover.css";
import "./line-trace.css";
import "./locale.css";
import "./services.css";
import "./home-theme.css";
import "./public-theme.css";
import "./interaction-refinements.css";
import "./blog-theme.css";
import "./public-buttons.css";
import { getLocale } from "@/lib/i18n-server";
import { headers } from "next/headers";
import { metadataForPath, siteUrl } from "@/lib/seo";
import { LocaleProvider } from "@/components/LocaleProvider";
import { FontPreloads } from "@/components/FontPreloads";
import { ProjectNavigationScroll } from "@/components/ProjectNavigationScroll";
import { contentRoute } from "@/lib/content-route";
import { initializeTheme } from "@/lib/theme-preference";

// Suppress the saved position on project reloads without a fragment.
const initializeProjectScroll = `(() => {
  if (location.hash || performance.getEntriesByType("navigation")[0]?.type !== "reload") return;
  const restoration = history.scrollRestoration;
  history.scrollRestoration = "manual";
  addEventListener("pageshow", () => {
    // The browser may already have queued restoration before the script ran.
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => { history.scrollRestoration = restoration; }, 0);
  }, { once: true });
})();`;

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getTranslations();
  return {
    metadataBase: new URL(siteUrl()),
    ...metadataForPath((await headers()).get("x-rycode-path") || "/", locale),
    title: {
      default: t("RYCODE"),
      template: t("%s | RYCODE"),
    },
    applicationName: "RYCODE",
  };
}
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const path = (await headers()).get("x-rycode-path") || "/";
  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <FontPreloads />
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
        {contentRoute(path)?.kind === "PROJECT" && (
          <script dangerouslySetInnerHTML={{ __html: initializeProjectScroll }} />
        )}
      </head>
      {/* Browser extensions such as ColorZilla may add attributes before hydration. */}
      <body suppressHydrationWarning>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
        <ProjectNavigationScroll />
        <Script src="/dropdown.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
