"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { contentRoute } from "@/lib/content-route";

export function NavigationScrollReset() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const historyPathname = useRef<string | null>(null);

  useLayoutEffect(() => {
    const rememberHistoryNavigation = () => {
      historyPathname.current =
        location.pathname === previousPathname.current
          ? null
          : location.pathname;
    };
    window.addEventListener("popstate", rememberHistoryNavigation, true);
    return () =>
      window.removeEventListener("popstate", rememberHistoryNavigation, true);
  }, []);

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const restoringHistory = historyPathname.current === pathname;
    historyPathname.current = null;

    // Next can retain the previous offset while the destination is in view.
    const path = pathname.replace(/^\/(?:fa|en)(?=\/|$)/, "") || "/";
    if (
      !restoringHistory &&
      !location.hash &&
      (path === "/" || contentRoute(path)?.kind === "PROJECT")
    ) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname]);

  return null;
}
