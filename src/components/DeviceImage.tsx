import Image, { type ImageProps } from "next/image";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { projectCapture } from "@/lib/project-captures";
import type { Locale } from "@/lib/i18n";
import { deviceScenes, referenceWidth, type Corners } from "./device-scenes";
import styles from "./DeviceImage.module.css";

// Project a rectangle onto a photographed display. The camera distance is the
// width of the scene (100cqw), so the perspective stays fixed when resized.
function projection([x, y, x1, y1, x2, y2, x3, y3]: Corners, aspect: number) {
  const dx = x - x1 + x2 - x3;
  const dy = y - y1 + y2 - y3;
  const det = (x1 - x2) * (y3 - y2) - (x3 - x2) * (y1 - y2);
  const g = (dx * (y3 - y2) - dy * (x3 - x2)) / det;
  const h = (dy * (x1 - x2) - dx * (y1 - y2)) / det;
  const u = (1 + g) / referenceWidth;
  const v = ((1 + h) * aspect) / referenceWidth;
  const matrix = [
    (x1 - x) * u,
    (y1 - y) * u,
    -g,
    0,
    (x3 - x) * v,
    (y3 - y) * v,
    -h * aspect,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
  ].map((n) => Number(n.toFixed(7)));
  return `perspective(100cqw) matrix3d(${matrix.join(",")})`;
}

type FrameProps = {
  src: string;
  scene: (typeof deviceScenes)[string];
  children: ReactNode;
  className?: string;
  fill?: boolean;
  contain?: boolean;
  screenProject?: string;
};

function Frame({
  src,
  scene,
  children,
  className,
  fill,
  contain,
  screenProject,
}: FrameProps) {
  const { ratio, screens } = scene;
  const left = (x: number) => `${(100 * x) / referenceWidth}%`;
  const top = (y: number) => `${(100 * y * ratio) / referenceWidth}%`;
  return (
    <span
      data-device-scene={src}
      className={`${styles.frame} ${fill ? styles.fill : ""} ${className ?? ""}`}
      style={{ "--scene-ratio": ratio } as CSSProperties}
    >
      <span className={styles.viewport}>
        <span className={styles.photo} data-contain={contain || undefined}>
          {children}
          {screens.map(
            (
              { project, corners, mobile, visible, softFocus, cropRatio },
              index,
            ) => {
              // Reuse single-display photos without repeating the same project.
              const capture = projectCapture(
                screens.length === 1 ? screenProject ?? project : project,
                mobile,
              );
              const aspect = cropRatio ?? (mobile ? 0.47 : 1.65);
              const mask = visible?.map(([x, y]) => `${left(x)} ${top(y)}`);
              const width = Math.hypot(
                corners[2] - corners[0],
                corners[3] - corners[1],
              );
              return (
                <span
                  key={index}
                  aria-hidden="true"
                  className={styles.layer}
                  data-soft-focus={softFocus}
                  style={
                    mask
                      ? { clipPath: `polygon(${mask.join(",")})` }
                      : undefined
                  }
                >
                  <span
                    className={styles.screen}
                    data-screen={mobile ? "mobile" : "desktop"}
                    style={{
                      left: left(corners[0]),
                      top: top(corners[1]),
                      aspectRatio: aspect,
                      transform: projection(corners, aspect),
                    }}
                  >
                    <Image
                      src={capture}
                      alt=""
                      fill
                      sizes={`${Math.ceil(width)}px`}
                      draggable={false}
                      style={
                        cropRatio
                          ? { objectFit: "cover", objectPosition: "center 30%" }
                          : undefined
                      }
                    />
                  </span>
                </span>
              );
            },
          )}
        </span>
      </span>
    </span>
  );
}

export function DeviceImage({
  contain,
  screenProject,
  className,
  alt,
  ...props
}: ImageProps & Pick<FrameProps, "contain" | "screenProject">) {
  const src = typeof props.src === "string" ? props.src : "";
  const scene = deviceScenes[src];
  if (!scene) {
    return <Image {...props} alt={alt} className={className} />;
  }
  return (
    <Frame
      src={src}
      scene={scene}
      fill={props.fill}
      className={className}
      contain={contain}
      screenProject={screenProject}
    >
      <Image {...props} alt={alt} />
    </Frame>
  );
}

export function JournalImage({
  locale,
  ...props
}: ComponentProps<"img"> & { locale?: Locale }) {
  const src = typeof props.src === "string" ? props.src : "";
  const scene = deviceScenes[src];
  if (!scene) return <img {...props} alt={props.alt ?? ""} />;
  const alt = props.alt ?? "";
  return (
    <Frame src={src} scene={scene}>
      <img
        {...props}
        alt={locale && alt ? scene.journalLabel?.[locale] ?? alt : alt}
      />
    </Frame>
  );
}
