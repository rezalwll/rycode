"use client";
import { Fragment, useEffect, useRef, type HTMLAttributes } from "react";
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
type Tag =
  | "div"
  | "span"
  | "section"
  | "header"
  | "p"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "label"
  | "ul";
type MotionProps = HTMLAttributes<HTMLElement> & { as?: Tag };
export function Reveal({
  as: Tag = "div",
  from = "translateY(24px)",
  viewportOffset = 0,
  duration = 900,
  delay = 0,
  easing = "cubic-bezier(.16,1,.3,1)",
  initialOpacity = 0,
  style,
  ...props
}: MotionProps & {
  from?: string;
  viewportOffset?: number;
  duration?: number;
  delay?: number;
  easing?: string;
  initialOpacity?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.style.opacity = "1";
          element.style.transform = "none";
          if (!reduced())
            animation = element.animate(
              [
                { opacity: initialOpacity, transform: from },
                { opacity: 1, transform: "none" },
              ],
              {
                duration,
                delay,
                easing,
                fill: "backwards",
              },
            );
          observer.disconnect();
        }
      },
      {
        threshold: 0,
        rootMargin: `0px 0px -${viewportOffset}px 0px`,
      },
    );
    if (reduced()) {
      element.style.opacity = "1";
      element.style.transform = "none";
    } else observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [from, viewportOffset, duration, delay, easing, initialOpacity]);
  return (
    <Tag
      {...props}
      // Observe the final box. A captured entrance transform can put a child
      // outside an ancestor's clipping area forever (notably the submit CTA).
      style={{ ...style, transform: "none" }}
      ref={(element: HTMLElement | null) => {
        ref.current = element;
      }}
    />
  );
}
export function SplitText({
  as: Tag = "div",
  scrollLinked = false,
  localizedText,
  children,
  ...props
}: MotionProps & { scrollLinked?: boolean; localizedText?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const chars = root.querySelectorAll<HTMLElement>(
      'span[style*="opacity"],span[style*="filter"],[data-animated-word]',
    );
    let animations: Animation[] = [];
    if (scrollLinked) {
      let frame = 0;
      const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
      const update = () => {
        frame = 0;
        const box = root.getBoundingClientRect();
        const reduceMotion = motionPreference.matches;
        const progress = reduceMotion
          ? 1
          : Math.max(
              0,
              Math.min(
                1,
                (innerHeight - box.top) / ((innerHeight + box.height) / 2),
              ),
            );
        chars.forEach((span, index) => {
          // Overlapping fades avoid snapping an entire word on at a scroll
          // threshold. Normalized spacing also works for the English letters.
          const start = (index / Math.max(1, chars.length - 1)) * 0.72;
          const phase = reduceMotion
            ? 1
            : Math.max(0, Math.min(1, (progress - start) / 0.28));
          const opacity = phase * phase * (3 - 2 * phase);
          span.style.transition = reduceMotion
            ? "none"
            : "opacity 420ms cubic-bezier(.22,1,.36,1), transform 600ms cubic-bezier(.22,1,.36,1)";
          span.style.opacity = String(opacity);
          span.style.transform = `translateY(${(1 - opacity) * 4}px)`;
          span.style.filter = "none";
        });
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      motionPreference.addEventListener("change", schedule);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        motionPreference.removeEventListener("change", schedule);
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        animations = Array.from(chars).flatMap((span, index) => {
          span.style.opacity = "1";
          span.style.transform = "none";
          span.style.filter = "none";
          return reduced()
            ? []
            : [
                span.animate(
                  [
                    {
                      opacity: 0,
                      transform: "translateY(60px)",
                      filter: "blur(5px)",
                    },
                    { opacity: 1, transform: "none", filter: "blur(0px)" },
                  ],
                  {
                    duration: 950,
                    delay: index * 20,
                    fill: "backwards",
                    easing: "cubic-bezier(.16,1,.3,1)",
                  },
                ),
              ];
        });
        observer.disconnect();
      },
      { threshold: 0 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [scrollLinked, localizedText]);
  return (
    <Tag
      {...props}
      aria-label={localizedText || props["aria-label"]}
      data-localized-split={localizedText ? "true" : undefined}
      ref={(element: HTMLElement | null) => {
        ref.current = element;
      }}
    >
      {localizedText
        ? localizedText.split(" ").map((word, index) => (
            <Fragment key={index}>
              {index > 0 ? " " : null}
              <span
                data-animated-word=""
                style={{ display: "inline-block", opacity: 1 }}
              >
                {word}
              </span>
            </Fragment>
          ))
        : children}
    </Tag>
  );
}
