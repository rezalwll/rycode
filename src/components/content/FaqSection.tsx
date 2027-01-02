import Link from "next/link";
import { BrandBanner } from "./BrandBanner";
import { FaqList, PublicFaq } from "@/components/content/PublicFaq";
import { getTranslations } from "@/lib/i18n-server";
import styles from "./FaqSection.module.css";

export type FaqEntry = { question: string; answer: string };

/** Shared by the public defaults and the administrator's published questions. */
export async function FaqSection({
  entries,
  home = false,
}: {
  entries: FaqEntry[];
  home?: boolean;
}) {
  const { locale, href } = await getTranslations();
  const fa = locale === "fa";
  return (
    <div className={styles.section} dir={fa ? "rtl" : "ltr"}>
      <div className={styles.layout}>
        <PublicFaq
          titleId="faq-title"
          title={fa ? "سوال از شما، پاسخ از ما" : "Your questions, answered"}
          intro={
            <p>
              {fa
                ? "هر چیزی که پیش از شروع همکاری خوب است بدانید"
                : "Everything worth knowing before we build together"}
            </p>
          }
        >
          <FaqList name="public-faq" items={entries} locale={locale} />
        </PublicFaq>
        {home ? (
          <BrandBanner
            id="home-project-invite"
            className={styles.homeInvite}
            title={
              fa
                ? "قدم بعدی پروژه‌ات چیه؟"
                : "What’s next for your project?"
            }
            description={
              fa
                ? "از هدفت، زمان‌بندی و چیزی که الان داری بگو با هم مشخص می‌کنیم از کجا شروع کنیم"
                : "Tell us what you want to achieve, what you already have, and when you need it We’ll figure out where to start together"
            }
          >
            <div className={styles.homeInviteActions}>
              <Link data-fill-button href={href("/contact")}>
                {fa ? "شروع گفت‌وگو" : "Start a conversation"}
              </Link>
              <Link data-secondary-action href={href("/services")}>
                {fa ? "همه خدمات" : "All services"}
              </Link>
            </div>
          </BrandBanner>
        ) : (
          <BrandBanner
            id="faq-contact"
            className={styles.help}
            heading="h3"
            layout="split"
            title={fa ? "هنوز سوالی دارید؟" : "Still have a question?"}
            description={
              fa
                ? "درباره پروژه‌تان با هم صحبت کنیم"
                : "Let’s talk about your project"
            }
          >
            <Link href={href("/contact")} data-fill-button>
              {fa ? "گفت‌وگو با رایکد" : "Talk to RYCODE"}
            </Link>
          </BrandBanner>
        )}
      </div>
    </div>
  );
}
