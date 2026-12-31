"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

/** Native React lifecycle for the reference's 1.5-second wheel easing and hero parallax. */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const scroll = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? null
      : new Lenis({ duration: 1.5, syncTouch: false });
    const stopInertia = () => {
      if (scroll?.isScrolling === "smooth") {
        scroll.stop();
        scroll.start();
      }
    };
    const handlePageLink = (event: MouseEvent) => {
      stopInertia();
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (
        !link ||
        link.hasAttribute("download") ||
        (link.target && link.target.toLowerCase() !== "_self")
      )
        return;

      const url = new URL(link.href);
      if (
        url.origin !== location.origin ||
        url.pathname !== location.pathname ||
        url.search !== location.search
      )
        return;

      if (!url.hash) {
        event.preventDefault();
        if (location.hash) history.pushState(null, "", url);
        if (scroll) {
          scroll.stop();
          scroll.start();
          scroll.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return;
      }

      if (!scroll) return;
      let fragment = url.hash.slice(1);
      try {
        fragment = decodeURIComponent(fragment);
      } catch {
        // Keep the literal fragment if it contains invalid percent encoding.
      }
      const target = document.getElementById(fragment);
      if (!target) return;
      event.preventDefault();
      const margin =
        Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      scroll.scrollTo(target, { offset: -margin });
      history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", handlePageLink, true);
    const removeClickListener = () =>
      document.removeEventListener("click", handlePageLink, true);
    if (!scroll) return removeClickListener;

    // Let keyboard scrolling and browser history take over from Lenis.
    window.addEventListener("keydown", stopInertia, true);
    window.addEventListener("popstate", stopInertia, true);

    let frame = 0;
    const hero = document.querySelector<HTMLElement>(".framer-15gz4dg");
    const intro = document.querySelector<HTMLElement>(".home-intro");
    const videoHero = intro?.querySelector<HTMLElement>(".rycode-hero-source");
    const videoFrame = videoHero?.querySelector<HTMLElement>(".hero-frame");
    let introTop = 0;
    let heroHeight = 1;
    let parallaxOffset: number | undefined;
    let lastProgress = -1;
    const measure = () => {
      introTop = intro ? intro.getBoundingClientRect().top + window.scrollY : 0;
      heroHeight = videoHero?.offsetHeight || 1;
    };
    measure();
    const resize = new ResizeObserver(measure);
    if (videoHero) resize.observe(videoHero);
    const tick = (time: number) => {
      scroll.raf(time);
      const offset = hero || videoFrame ? window.scrollY : 0;
      if (hero) {
        const nextOffset = -Math.min(offset, innerHeight * 2) * 0.2;
        if (nextOffset !== parallaxOffset) {
          hero.style.transform = `translateY(${nextOffset}px)`;
          parallaxOffset = nextOffset;
        }
      }
      if (videoFrame) {
        const progress = Math.max(
          0,
          Math.min(1, (offset - introTop) / (heroHeight * 0.9)),
        );
        if (Math.abs(progress - lastProgress) > 0.0001) {
          videoFrame.style.transform = progress
            ? `scale(${1 - progress * 0.035})`
            : "none";
          lastProgress = progress;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      scroll.destroy();
      resize.disconnect();
      removeClickListener();
      window.removeEventListener("keydown", stopInertia, true);
      window.removeEventListener("popstate", stopInertia, true);
      if (hero) hero.style.transform = "none";
      if (videoFrame) videoFrame.style.transform = "none";
    };
  }, [pathname]);
  return null;
}
