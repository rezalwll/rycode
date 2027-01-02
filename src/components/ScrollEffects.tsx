"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

// Lenis replaces native fragment navigation, including its keyboard focus move.
function focusFragment(target: HTMLElement) {
  const destination =
    target.id === "main" ? target.querySelector<HTMLElement>("main h1") : target;
  if (!destination) return;
  if (destination.tabIndex < 0 && !destination.hasAttribute("tabindex")) {
    destination.tabIndex = -1;
    destination.addEventListener(
      "blur",
      () => destination.removeAttribute("tabindex"),
      { once: true },
    );
  }
  destination.focus({ preventScroll: true });
}

/** Native React lifecycle for the reference's 1.5-second wheel easing and hero parallax. */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const scroll = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? null
      : new Lenis({
          duration: 1.5,
          syncTouch: false,
          prevent: (node) =>
            node instanceof HTMLTextAreaElement && node.scrollHeight > node.clientHeight,
        });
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

      if (!scroll && url.hash !== "#main") return;
      let fragment = url.hash.slice(1);
      try {
        fragment = decodeURIComponent(fragment);
      } catch {
        // Keep the literal fragment if it contains invalid percent encoding.
      }
      const target = document.getElementById(fragment);
      if (!target) return;
      event.preventDefault();
      if (location.hash !== url.hash) history.pushState(null, "", url.hash);
      focusFragment(target);
      if (!scroll) {
        target.scrollIntoView({ behavior: "instant" });
        return;
      }
      const margin =
        Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      scroll.scrollTo(target, { offset: -margin });
    };
    document.addEventListener("click", handlePageLink, true);
    const removeClickListener = () =>
      document.removeEventListener("click", handlePageLink, true);
    if (!scroll) return removeClickListener;

    // Let keyboard scrolling and browser history take over from Lenis.
    window.addEventListener("keydown", stopInertia, true);
    window.addEventListener("popstate", stopInertia, true);

    let frame = 0;
    const intro = document.querySelector<HTMLElement>(".home-intro");
    const videoHero = intro?.querySelector<HTMLElement>(".rycode-hero-source");
    const videoFrame = videoHero?.querySelector<HTMLElement>(".hero-frame");
    let introTop = 0;
    let heroHeight = 1;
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
      if (videoFrame) {
        const progress = Math.max(
          0,
          Math.min(1, (window.scrollY - introTop) / (heroHeight * 0.9)),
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
      if (videoFrame) videoFrame.style.transform = "none";
    };
  }, [pathname]);
  return null;
}
