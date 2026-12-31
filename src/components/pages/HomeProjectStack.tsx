"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import styles from "./HomeProjectStack.module.css";

const stackMedia =
  "(min-width: 768px) and (min-height: 580px) and (prefers-reduced-motion: no-preference)";

export function HomeProjectStack({
  children,
  managed,
}: {
  children: ReactNode[];
  managed: boolean;
}) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const stack = ref.current;
    if (!stack || stack.children.length < 2) return;
    const cards = Array.from(
      stack.querySelectorAll<HTMLElement>(":scope > li"),
    );
    const isHomePortfolio = stack.closest("[data-home-portfolio]") !== null;
    const media = matchMedia(stackMedia);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!media.matches) return;
      const bounds = stack.getBoundingClientRect();
      if (bounds.top > window.innerHeight || bounds.bottom < 0) return;

      const progress = cards.map((card) => {
        const { top, height } = card.getBoundingClientRect();
        const pin = Number.parseFloat(getComputedStyle(card).insetBlockStart);
        const travel = Math.min(height / 2, 200);
        return Math.max(0, Math.min(1, 1 - (top - pin) / travel));
      });

      // The incoming card stays full width while earlier cards recede by depth.
      let depth = 0;
      for (let index = cards.length - 1; index >= 0; index--) {
        const scale = (1 - 0.054 * depth).toFixed(4);
        const style = cards[index].style;
        if (style.getPropertyValue("--project-card-scale") !== scale)
          style.setProperty("--project-card-scale", scale);
        depth += progress[index];
      }
    };

    function schedule() {
      if (media.matches && !frame) frame = requestAnimationFrame(update);
    }

    const resizeStack = () => {
      if (isHomePortfolio && media.matches) {
        const start = Number.parseFloat(getComputedStyle(cards[0]).insetBlockStart);
        const available = window.innerHeight - start - 12;
        const spacing = cards
          .slice(1)
          .map((card, index) => (available - card.offsetHeight) / (index + 1));
        stack.style.setProperty(
          "--stack-fit-step",
          `${Math.max(0, Math.min(...spacing))}px`,
        );
      }
      schedule();
    };

    const resize = new ResizeObserver(resizeStack);
    resize.observe(stack);
    if (isHomePortfolio) cards.forEach((card) => resize.observe(card));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resizeStack);
    media.addEventListener("change", resizeStack);
    resizeStack();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resizeStack);
      media.removeEventListener("change", resizeStack);
    };
  }, [children]);

  return (
    <ol
      ref={ref}
      className={styles.stack}
      style={{ "--stack-card-count": children.length } as CSSProperties}
      data-home-project-stack
      data-project-cards={managed || undefined}
      role="list"
    >
      {children}
    </ol>
  );
}
