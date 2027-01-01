import { DeviceImage } from "@/components/DeviceImage";
import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./ServiceArtwork.module.css";

type Bounds = [left: number, top: number, width: number, height: number];

// Frame the screen inside each mockup. The source art remains usable elsewhere.
const homeCrops: Record<string, Bounds> = {
  "custom-excel": [90, 66, 710, 378],
  "reporting-dashboard": [55, 58, 841, 434],
  "stalled-project": [206, 35, 497, 420],
  "technical-seo": [124, 72, 632, 354],
  "website-support": [73, 71, 758, 430],
  "workflow-automation": [253, 54, 396, 391],
};

const homePrefix = "/brand/home-service-cards/";

export function ServiceArtwork({
  src,
  className,
  sizes,
  framing = "screen",
}: {
  src: string;
  className: string;
  sizes: string;
  framing?: "screen" | "card";
}) {
  const isHome = src.startsWith(homePrefix);
  const file = src.slice(src.lastIndexOf("/") + 1).replace(/\.webp$/, "");
  const bounds =
    framing === "screen" && isHome ? homeCrops[file] : undefined;
  const frameClass = `${styles.frame} ${className}`;

  if (!bounds) {
    return (
      <div
        className={framing === "card" ? `${frameClass} ${styles.card}` : frameClass}
      >
        <DeviceImage
          src={src}
          alt=""
          fill
          sizes={sizes}
          unoptimized={!isHome}
          draggable={false}
        />
      </div>
    );
  }

  const [left, top, width, height] = bounds;
  const [sourceWidth, sourceHeight] = [896, 504];
  const cropStyle = {
    "--crop-ratio": width / height,
    "--source-width": `${(sourceWidth / width) * 100}%`,
    "--source-height": `${(sourceHeight / height) * 100}%`,
    "--source-left": `${(-left / width) * 100}%`,
    "--source-top": `${(-top / height) * 100}%`,
  } as CSSProperties;

  return (
    <div className={`${frameClass} ${styles.cropped}`}>
      <div className={styles.crop} style={cropStyle}>
        <Image
          src={src}
          alt=""
          width={sourceWidth}
          height={sourceHeight}
          unoptimized
          draggable={false}
        />
      </div>
    </div>
  );
}
