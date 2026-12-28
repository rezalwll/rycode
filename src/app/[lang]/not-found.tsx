import { getTranslations } from "@/lib/i18n-server";
import { referenceStyles } from "@/styles/reference-styles";
import type { Metadata } from "next";
import { NotFoundBlock0 } from "@/components/pages/NotFoundBlock0";
import { NotFoundHeroSection } from "@/components/pages/NotFoundHeroSection";
import { NotFoundAnalytics } from "@/components/AnonymousAnalytics";
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslations();
  return { title: t("Page not found") };
}
export default function Page() {
  return (
    <main
      data-framer-root=""
      className="framer-ETkyq framer-10cx92z contents!"
      style={referenceStyles.s430a37b031}
    >
      <NotFoundAnalytics />
      <NotFoundBlock0 />
      <NotFoundHeroSection />
    </main>
  );
}
