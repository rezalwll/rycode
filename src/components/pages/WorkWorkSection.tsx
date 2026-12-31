import Image from "next/image";
import { getTranslations } from "@/lib/i18n-server";
import { localizedHref } from "@/lib/i18n";
import { ProgressLink as Link } from "@/components/ProgressLink";
import { Reveal } from "@/components/Motion";
import { referenceStyles } from "@/styles/reference-styles";
import { contentPath, type PublicContent } from "@/server/content";
import styles from "./Work.module.css";

const examples = [
  {
    path: "/work/finance-saas-website",
    image: "/assets/5c389cc347701526.png",
    title: "Finance SaaS Website",
    summary:
      "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion.",
  },
  {
    path: "/work/ai-automation-platform",
    image: "/assets/c055dfbc646842dc.png",
    title: "AI Automation Platform",
    summary:
      "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design.",
  },
  {
    path: "/work/fashion-ecommerce",
    image: "/assets/139099262b4af3c7.png",
    title: "Fashion Ecommerce",
    summary:
      "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic.",
  },
  {
    path: "/work/logistics-company",
    image: "/assets/9e6a623a95964bcc.png",
    title: "Logistics Company",
    summary:
      "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients.",
  },
  {
    path: "/work/creative-agency",
    image: "/assets/975c8c2047116118.png",
    title: "Creative Agency",
    summary:
      "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling.",
  },
  {
    path: "/work/ai-agency-website",
    image: "/assets/1f85b9f13658cfe3.png",
    title: "AI Agency Website",
    summary:
      "A high-converting agency website crafted with premium interactions, clean layouts, and a modern visual identity.",
  },
];

type Card = Pick<PublicContent, "title" | "summary" | "image" | "imageAlt"> & {
  path: string;
};

function WorkCard({ card }: { card: Card }) {
  const sizes =
    "(max-width: 767px) calc(100vw - 54px), (max-width: 1200px) calc(100vw - 96px), 1072px";
  const unoptimized = Boolean(
    card.image && !/^\/(?!\/|media\/)/.test(card.image),
  );

  return (
    <Link
      className={`framer-1s211g6 framer-z64aky ${styles.workCardLink}`}
      href={card.path}
      aria-label={card.title}
    >
      <Reveal
        className="framer-1l4ll9g-container"
        style={referenceStyles.s5916c9ffdd}
        as="div"
        from="translateY(40px)"
        duration={620}
      >
        <div className={styles.workCard} data-work-card>
          {card.image && (
            <Image
              className={styles.workCover}
              src={card.image}
              alt={card.imageAlt}
              fill
              sizes={sizes}
              unoptimized={unoptimized}
            />
          )}
          <div className={styles.workPreview} data-work-preview aria-hidden="true">
            {card.image && (
              <Image
                src={card.image}
                alt=""
                width={1600}
                height={925}
                sizes={sizes}
                unoptimized={unoptimized}
              />
            )}
          </div>
          <div className={styles.workCaption}>
            <h3 dir="auto">{card.title}</h3>
            {card.summary && <p dir="auto">{card.summary}</p>}
          </div>
        </div>
      </Reveal>
    </Link>
  );
}

export async function WorkWorkSection({ items }: { items?: PublicContent[] }) {
  const { href, t, locale } = await getTranslations();
  const cards = items
    ? items.map((item) => ({
        path: localizedHref(contentPath(item), item.locale),
        title: item.title,
        summary: item.summary,
        image: item.image,
        imageAlt: item.imageAlt,
      }))
    : examples.map((item) => ({
        path: href(item.path),
        title: t(item.title),
        summary: t(item.summary),
        image: item.image,
        imageAlt: t(item.title),
      }));
  return (
    <section
      className="framer-10d3fdc"
      data-framer-name="Work Section"
      aria-label={t("Projects")}
    >
      <div className="framer-1llhsa3" data-framer-name="Container">
        <div className="framer-hrj0um" data-framer-name="Content">
          <div
            className="framer-1fqxwy5"
            data-project-cards={items ? true : undefined}
            lang={items?.[0]?.locale ?? locale}
          >
            {cards.map((card) => (
              <WorkCard key={card.path} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
