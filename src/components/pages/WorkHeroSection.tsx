import Image from "next/image";
import { WorkArtwork } from "@/components/WorkArtwork";
import styles from "./Work.module.css";
import { LineTrace } from "@/components/LineTrace";
import { ProgressLink } from "@/components/ProgressLink";
import { getTranslations } from "@/lib/i18n-server";
import { localizedHref } from "@/lib/i18n";
import { Reveal, SplitText } from "@/components/Motion";
import { publishedProjectLocales } from "@/server/content";
import { referenceStyles } from "@/styles/reference-styles";

const visualsPath = "/brand/portfolio/hero-visuals/";
const projectVisuals: {
  slug: string;
  slot: string;
  file: string;
  name: { fa: string; en: string };
  position: string;
  fit?: "contain";
  background?: string;
}[] = [
  {
    slug: "mist",
    slot: "framer-189uupa",
    file: "mist.avif",
    name: { fa: "میست", en: "Mist" },
    position: "center 43%",
  },
  {
    slug: "didman",
    slot: "framer-9hfwsm",
    file: "didman.jpg",
    name: { fa: "دیدمان", en: "Didman" },
    position: "center",
  },
  {
    slug: "veloura",
    slot: "framer-1izge4o",
    file: "veloura.avif",
    name: { fa: "ولورا", en: "Veloura" },
    position: "center",
    fit: "contain",
    background: "#570e1e",
  },
  {
    slug: "chidar",
    slot: "framer-nbgmph",
    file: "chidar.webp",
    name: { fa: "چیدار", en: "Chidar" },
    position: "center",
  },
  {
    slug: "rokhnama",
    slot: "framer-2ivbrf",
    file: "rokhnama.webp",
    name: { fa: "رخ‌نما", en: "Rokhnama" },
    position: "center",
  },
  {
    slug: "agnia",
    slot: "framer-1ovzu5w",
    file: "agnia.webp",
    name: { fa: "آگنیا", en: "Agnia" },
    position: "center 40%",
  },
];

export async function WorkHeroSection() {
  const { t, locale } = await getTranslations();
  const destinations = await publishedProjectLocales(
    projectVisuals.map(({ slug }) => slug),
    locale,
  );
  return (
    <section className="framer-tv7fdn" data-framer-name="Hero Section">
      <div
        className="framer-ug79fj"
        data-framer-name="Container"
        data-work-frame
      >
        <div
          className="framer-1qyvljh"
          data-framer-name="Line Top"
          data-work-frame-line="top"
        >
          <LineTrace className="framer-piet4b" axis="x" />
        </div>
        <div
          className="framer-1ynebvx"
          data-framer-name="Line Botton"
          data-work-frame-line="bottom"
        >
          <LineTrace className="framer-1szfrtd" axis="x" />
        </div>
        <div
          className="framer-569kmd"
          data-framer-name="Line Left"
          data-work-frame-line="left"
        >
          <LineTrace className="framer-2y5gkq" axis="y" />
        </div>
        <div
          className="framer-dkrwus"
          data-framer-name="Line Right"
          data-work-frame-line="right"
        >
          <LineTrace className="framer-1k6vkmt" axis="y" />
        </div>
        <div
          className="framer-1xa203k"
          data-work-frame-star="top-left"
          aria-hidden="true"
        >
          <div
            data-framer-background-image-wrapper="true"
            style={referenceStyles.s8a54025f8d}
          >
            <img
              decoding="async"
              width="13"
              height="13"
              src="/assets/44648efdb77196fa.svg"
              alt=""
              className="w-full! h-full!"
              style={referenceStyles.s1100a320a2}
            />
          </div>
        </div>
        <div
          className="framer-1r31o5d"
          data-work-frame-star="top-right"
          aria-hidden="true"
        >
          <div
            data-framer-background-image-wrapper="true"
            style={referenceStyles.s8a54025f8d}
          >
            <img
              decoding="async"
              width="13"
              height="13"
              src="/assets/44648efdb77196fa.svg"
              alt=""
              className="w-full! h-full!"
              style={referenceStyles.s1100a320a2}
            />
          </div>
        </div>
        <div
          className="framer-1q0pufk"
          data-work-frame-star="bottom-left"
          aria-hidden="true"
        >
          <div
            data-framer-background-image-wrapper="true"
            style={referenceStyles.s8a54025f8d}
          >
            <img
              decoding="async"
              width="13"
              height="13"
              src="/assets/44648efdb77196fa.svg"
              alt=""
              className="w-full! h-full!"
              style={referenceStyles.s1100a320a2}
            />
          </div>
        </div>
        <div
          className="framer-1srqefr"
          data-work-frame-star="bottom-right"
          aria-hidden="true"
        >
          <div
            data-framer-background-image-wrapper="true"
            style={referenceStyles.s8a54025f8d}
          >
            <img
              decoding="async"
              width="13"
              height="13"
              src="/assets/44648efdb77196fa.svg"
              alt=""
              className="w-full! h-full!"
              style={referenceStyles.s1100a320a2}
            />
          </div>
        </div>
        <div className="framer-14wezeb" data-framer-name="Content">
          <WorkArtwork
            className="framer-o1qkk6"
            data-framer-appear-id="o1qkk6"
            data-framer-name="Image"
            style={referenceStyles.s753530771e}
          >
            {projectVisuals.map(
              ({ slug, slot, file, name, position, fit, background }) => {
                const destination = destinations.get(slug);
                const artwork = (
                  <div
                    data-framer-background-image-wrapper="true"
                    style={{
                      ...referenceStyles.s8a54025f8d,
                      backgroundColor: background,
                    }}
                  >
                    <Image
                      src={visualsPath + file}
                      alt=""
                      fill
                      sizes="(max-width: 767.98px) 12vw, 144px"
                      style={{
                        ...referenceStyles.s258149b79d,
                        objectPosition: position,
                        objectFit: fit ?? "cover",
                      }}
                    />
                    <span className={styles.heroVisualCaption} dir="auto">
                      {name[locale]}
                    </span>
                  </div>
                );

                return destination ? (
                  <ProgressLink
                    key={slug}
                    className={`${slot} ${styles.heroVisualLink}`}
                    data-work-hero-visual
                    href={localizedHref(`/work/${slug}`, destination)}
                    aria-label={name[locale]}
                  >
                    {artwork}
                  </ProgressLink>
                ) : (
                  <div
                    key={slug}
                    className={slot}
                    data-work-hero-visual
                    aria-hidden="true"
                  >
                    {artwork}
                  </div>
                );
              },
            )}
          </WorkArtwork>
          <Reveal
            className="framer-1dqfk20-container"
            data-code-component-plugin-id="84d4c1"
            data-framer-appear-id="1dqfk20"
            style={referenceStyles.s753530771e}
            as="div"
            from="translateY(300px)"
          >
            <div className="ssr-variant hidden-z2ghmu hidden-1suspea">
              <SplitText
                className={`${styles.heading} w-full!`}
                style={referenceStyles.s74a84b5217}
                as="h2"
                scrollLinked={true}
                localizedText={
                  locale === "fa"
                    ? t("Selected Projects. Real Business Impact.")
                    : undefined
                }
              >
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"S"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"l"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"d"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"P"}</span>
                  <span style={referenceStyles.s354fe386da}>{"r"}</span>
                  <span style={referenceStyles.s354fe386da}>{"o"}</span>
                  <span style={referenceStyles.s354fe386da}>{"j"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"."}</span>
                  <span style={referenceStyles.s354fe386da}>{" "}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"R"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"a"}</span>
                  <span style={referenceStyles.s354fe386da}>{"l"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"B"}</span>
                  <span style={referenceStyles.s354fe386da}>{"u"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"i"}</span>
                  <span style={referenceStyles.s354fe386da}>{"n"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"I"}</span>
                  <span style={referenceStyles.s354fe386da}>{"m"}</span>
                  <span style={referenceStyles.s354fe386da}>{"p"}</span>
                  <span style={referenceStyles.s354fe386da}>{"a"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"."}</span>
                </span>
              </SplitText>
            </div>
            <div className="ssr-variant hidden-3tl24i hidden-1suspea">
              <SplitText
                className={`${styles.heading} w-full!`}
                style={referenceStyles.s199340d136}
                as="h2"
                scrollLinked={true}
                localizedText={
                  locale === "fa"
                    ? t("Selected Projects. Real Business Impact.")
                    : undefined
                }
              >
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"S"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"l"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"d"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"P"}</span>
                  <span style={referenceStyles.s354fe386da}>{"r"}</span>
                  <span style={referenceStyles.s354fe386da}>{"o"}</span>
                  <span style={referenceStyles.s354fe386da}>{"j"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"."}</span>
                  <span style={referenceStyles.s354fe386da}>{" "}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"R"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"a"}</span>
                  <span style={referenceStyles.s354fe386da}>{"l"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"B"}</span>
                  <span style={referenceStyles.s354fe386da}>{"u"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"i"}</span>
                  <span style={referenceStyles.s354fe386da}>{"n"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"I"}</span>
                  <span style={referenceStyles.s354fe386da}>{"m"}</span>
                  <span style={referenceStyles.s354fe386da}>{"p"}</span>
                  <span style={referenceStyles.s354fe386da}>{"a"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"."}</span>
                </span>
              </SplitText>
            </div>
            <div className="ssr-variant hidden-3tl24i hidden-z2ghmu">
              <SplitText
                className={`${styles.heading} w-full!`}
                style={referenceStyles.s78db03cecf}
                as="h2"
                scrollLinked={true}
                localizedText={
                  locale === "fa"
                    ? t("Selected Projects. Real Business Impact.")
                    : undefined
                }
              >
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"S"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"l"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"d"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"P"}</span>
                  <span style={referenceStyles.s354fe386da}>{"r"}</span>
                  <span style={referenceStyles.s354fe386da}>{"o"}</span>
                  <span style={referenceStyles.s354fe386da}>{"j"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"."}</span>
                  <span style={referenceStyles.s354fe386da}>{" "}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"R"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"a"}</span>
                  <span style={referenceStyles.s354fe386da}>{"l"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"B"}</span>
                  <span style={referenceStyles.s354fe386da}>{"u"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"i"}</span>
                  <span style={referenceStyles.s354fe386da}>{"n"}</span>
                  <span style={referenceStyles.s354fe386da}>{"e"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                  <span style={referenceStyles.s354fe386da}>{"s"}</span>
                </span>
                <span style={referenceStyles.s22ed7e0551}>
                  <span style={referenceStyles.s354fe386da}> </span>
                </span>
                <span style={referenceStyles.se34a5ceebc}>
                  <span style={referenceStyles.s354fe386da}>{"I"}</span>
                  <span style={referenceStyles.s354fe386da}>{"m"}</span>
                  <span style={referenceStyles.s354fe386da}>{"p"}</span>
                  <span style={referenceStyles.s354fe386da}>{"a"}</span>
                  <span style={referenceStyles.s354fe386da}>{"c"}</span>
                  <span style={referenceStyles.s354fe386da}>{"t"}</span>
                  <span style={referenceStyles.s354fe386da}>{"."}</span>
                </span>
              </SplitText>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
