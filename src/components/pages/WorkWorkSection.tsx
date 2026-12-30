import { getTranslations } from "@/lib/i18n-server";
import { localizedHref } from "@/lib/i18n";
import { ProgressLink as Link } from "@/components/ProgressLink";
import { Reveal } from "@/components/Motion";
import { referenceStyles } from "@/styles/reference-styles";
import { contentPath, type PublicContent } from "@/server/content";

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

function Cover({
  card,
  decorative = false,
}: {
  card: Card;
  decorative?: boolean;
}) {
  if (!card.image) return null;
  return (
    <div
      data-framer-background-image-wrapper="true"
      style={referenceStyles.s8a54025f8d}
    >
      <img
        decoding="async"
        loading="lazy"
        src={card.image}
        alt={decorative ? "" : card.imageAlt}
        className="w-full! h-full!"
        style={referenceStyles.s258149b79d}
      />
    </div>
  );
}

function Caption({ card, hover = false }: { card: Card; hover?: boolean }) {
  const Heading = hover ? "div" : "h3";
  return (
    <div className={hover ? "framer-16pyk2f" : "framer-ahnkoi"}>
      <div
        className={hover ? "framer-1e59ee2" : "framer-52e6s5"}
        data-framer-component-type="RichTextContainer"
        style={referenceStyles.see41b2de46}
      >
        <Heading
          className="framer-text framer-styles-preset-1n8fd82"
          dir="auto"
          style={referenceStyles.s014a368608}
        >
          {card.title}
        </Heading>
      </div>
      {card.summary && (
        <div
          className={hover ? "framer-p3dpy" : "framer-86or56"}
          data-framer-component-type="RichTextContainer"
          style={referenceStyles.s3a05f9f9c1}
        >
          <p
            className="framer-text framer-styles-preset-egbnuh"
            dir="auto"
            style={referenceStyles.s833ee3534c}
          >
            {card.summary}
          </p>
        </div>
      )}
    </div>
  );
}

function WorkCard({ card }: { card: Card }) {
  return (
    <Link
      className="framer-1s211g6 framer-z64aky"
      href={card.path}
      aria-label={card.title}
    >
      <Reveal
        className="framer-1l4ll9g-container"
        style={referenceStyles.s5916c9ffdd}
        as="div"
        from="translateY(200px)"
        viewportOffset={200}
        duration={1200}
      >
        <div
          className="framer-7wCKM framer-A8dYT framer-OQzud framer-5BqlT framer-1f3fcye framer-v-1f3fcye w-full!"
          style={referenceStyles.sbc989dc343}
        >
          <div
            className="framer-1crex6q"
            data-framer-name="Image"
            style={referenceStyles.sbc989dc343}
          >
            <div className="framer-1qqezkx" style={referenceStyles.s3d15f10c59}>
              <Cover card={card} />
            </div>
            <div
              className="framer-10vim37"
              data-framer-name="Layer"
              style={referenceStyles.s472d7cdf86}
            />
          </div>
          <div
            className="framer-1oq7wyn"
            data-framer-name="Title Wrapper"
            style={referenceStyles.sb9473ab68e}
          >
            <Caption card={card} />
          </div>
          <div
            className="framer-hrddsa"
            data-framer-name="Hover"
            aria-hidden="true"
            style={referenceStyles.s888a330fb5}
          >
            <div className="framer-1qyebu1">
              <div
                className="framer-170e1mz"
                style={referenceStyles.sbc989dc343}
              >
                <Cover card={card} decorative />
              </div>
              <div
                className="framer-6aujbd"
                data-framer-name="Layer"
                style={referenceStyles.se1fb606277}
              />
            </div>
            <div
              className="framer-jkza45"
              data-framer-name="Title Wrapper"
              style={referenceStyles.s2d22c5c87a}
            >
              <Caption card={card} hover />
            </div>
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
