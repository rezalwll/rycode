import type { CSSProperties } from "react";
import { getTranslations } from "@/lib/i18n-server";
import { localizedHref } from "@/lib/i18n";
import { ProgressLink as Link } from "@/components/ProgressLink";
import { Reveal, SplitText } from "@/components/Motion";
import { referenceStyles } from "@/styles/reference-styles";
import { listPublishedContent, siteSettings } from "@/server/content";
import { ProjectCardArtwork } from "@/components/content/ProjectCardArtwork";
import cardStyles from "@/components/content/ProjectCardArtwork.module.css";
import { HomeProjectStack } from "./HomeProjectStack";
import stackStyles from "./HomeProjectStack.module.css";

const projectExamples = [
  {
    slug: "finance-saas-website",
    image: "/assets/5c389cc347701526.png",
    title: "Finance SaaS Website",
    summary:
      "A premium Framer website designed for a modern fintech startup with a focus on trust, speed, and conversion",
  },
  {
    slug: "ai-automation-platform",
    image: "/assets/c055dfbc646842dc.png",
    title: "AI Automation Platform",
    summary:
      "A scalable product website built to simplify complex AI solutions through clear storytelling and intuitive design",
  },
  {
    slug: "fashion-ecommerce",
    image: "/assets/139099262b4af3c7.png",
    title: "Fashion Ecommerce",
    summary:
      "An editorial shopping experience crafted to showcase premium products with a clean, modern aesthetic",
  },
  {
    slug: "logistics-company",
    image: "/assets/9e6a623a95964bcc.png",
    title: "Logistics Company",
    summary:
      "A conversion-focused website helping logistics businesses build credibility and attract enterprise clients",
  },
  {
    slug: "creative-agency",
    image: "/assets/975c8c2047116118.png",
    title: "Creative Agency",
    summary:
      "A bold agency website featuring immersive interactions, smooth animations, and premium visual storytelling",
  },
];

export async function HomeWorkSection({
  placement = "home",
}: {
  placement?: "home" | "website";
}) {
  const { t, locale, href } = await getTranslations();
  const isWebsite = placement === "website";
  const exampleKey = isWebsite
    ? "portfolio.websiteExamples"
    : "portfolio.homeExamples";
  const projectOptions = { projectPlacement: placement };
  const [projects, settings] = await Promise.all([
    listPublishedContent("PROJECT", locale, projectOptions),
    siteSettings(),
  ]);
  let { items } = projects;
  if (!isWebsite && !items.length && locale === "en") {
    ({ items } = await listPublishedContent("PROJECT", "fa", projectOptions));
  }
  if (!items.length && settings[exampleKey] === false) {
    return isWebsite ? (
      <div id="build-work" className={cardStyles.websiteSection} />
    ) : null;
  }
  const projectCards = items.length
    ? (isWebsite ? items.slice(0, 3) : items).map((item) => {
        const card = isWebsite ? item.websiteCard : item.homeCard;
        const image = card?.image ?? item.image;
        return {
          slug: item.slug,
          path: localizedHref("/work/" + item.slug, item.locale),
          locale: item.locale,
          image,
          imageAlt: image === item.image ? item.imageAlt : "",
          title: card?.title ?? item.title,
          summary: card?.summary ?? item.summary,
        };
      })
    : projectExamples.map(({ slug, image, title, summary }) => ({
        slug,
        path: href("/work/" + slug),
        locale,
        image,
        title: t(title),
        summary: t(summary),
        imageAlt: "",
      }));
  const cardsPerStack = isWebsite ? projectCards.length : 3;
  const cardGroups = Array.from(
    { length: Math.ceil(projectCards.length / cardsPerStack) },
    (_, index) =>
      projectCards.slice(index * cardsPerStack, (index + 1) * cardsPerStack),
  );
  const section = (
    <section
      className={
        isWebsite
          ? `framer-1udbsna ${cardStyles.websiteSection}`
          : "framer-1udbsna"
      }
      data-framer-name="Work Section"
      id={isWebsite ? "build-work" : "Work Section"}
    >
      <div className="framer-1kn21x8" data-framer-name="Container">
        <div className="framer-ol3tf0" data-framer-name="Content">
          <Reveal
            className="framer-rxknkg"
            data-framer-name="Tag & Title"
            style={referenceStyles.s5916c9ffdd}
            as="div"
            from="translateY(24px)"
            duration={1200}
            easing="cubic-bezier(.22,1,.36,1)"
          >
            <div
              className="framer-14zfqxv-container"
              data-code-component-plugin-id="84d4c1"
            >
              <div className="ssr-variant hidden-1bcn26v hidden-1fs2pis">
                <SplitText
                  className="w-full!"
                  style={referenceStyles.s74a84b5217}
                  as="div"
                  scrollLinked={true}
                  localizedText={
                    locale === "fa"
                      ? t("Build, Launch, and Scale with Confidence")
                      : undefined
                  }
                >
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"B"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"L"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"S"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"w"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"t"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"C"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"o"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"f"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                </SplitText>
              </div>
              <div className="ssr-variant hidden-72rtr7 hidden-1fs2pis">
                <SplitText
                  className="w-full!"
                  style={referenceStyles.s199340d136}
                  as="div"
                  scrollLinked={true}
                  localizedText={
                    locale === "fa"
                      ? t("Build, Launch, and Scale with Confidence")
                      : undefined
                  }
                >
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"B"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"L"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"S"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"w"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"t"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"C"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"o"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"f"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                </SplitText>
              </div>
              <div className="ssr-variant hidden-1bcn26v hidden-72rtr7">
                <SplitText
                  className="w-full!"
                  style={referenceStyles.s78db03cecf}
                  as="div"
                  scrollLinked={true}
                  localizedText={
                    locale === "fa"
                      ? t("Build, Launch, and Scale with Confidence")
                      : undefined
                  }
                >
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"B"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"L"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"u"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{","}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"S"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"a"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"l"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"w"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"t"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"h"}</span>
                  </span>
                  <span style={referenceStyles.s22ed7e0551}>
                    <span style={referenceStyles.s4c7dd41f2b}> </span>
                  </span>
                  <span style={referenceStyles.se34a5ceebc}>
                    <span style={referenceStyles.s4c7dd41f2b}>{"C"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"o"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"f"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"i"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"d"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"n"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"c"}</span>
                    <span style={referenceStyles.s4c7dd41f2b}>{"e"}</span>
                  </span>
                </SplitText>
              </div>
            </div>
          </Reveal>
          <div className={stackStyles.groups} lang={projectCards[0].locale}>
            {cardGroups.map((group) => (
              <HomeProjectStack key={group[0].slug} managed={items.length > 0}>
                {group.map((card, index) => (
                  <li
                    key={card.slug}
                    style={{ "--project-card-index": index } as CSSProperties}
                  >
                    <Link className={cardStyles.link} href={card.path}>
                      <ProjectCardArtwork
                        image={card.image}
                        imageAlt={card.imageAlt}
                        title={card.title}
                        summary={card.summary}
                        locale={card.locale}
                        stacked
                      />
                    </Link>
                  </li>
                ))}
              </HomeProjectStack>
            ))}
            {!isWebsite && (
              <Link
                className={stackStyles.moreProjects}
                data-secondary-action
                href={href("/work")}
                lang={locale}
              >
                {t("View all projects")}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
  return isWebsite ? (
    <div className="home-colorful framer-HujZo contents!">{section}</div>
  ) : (
    section
  );
}
