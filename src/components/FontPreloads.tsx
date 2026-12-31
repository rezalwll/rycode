"use client";

import { preload } from "react-dom";

export function FontPreloads() {
  const options = {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  } as const;

  preload("/fonts/iranyekan.woff2", options);
  preload("/fonts/space-grotesk/space-grotesk-variable.woff2", options);

  return null;
}
