"use client";

import { useEffect, useRef } from "react";

export function FormFeedback({
  message,
  role = "status",
  className,
}: {
  message: string;
  role?: "status" | "alert";
  className: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const feedback = ref.current;
    const form = feedback?.closest("form");
    if (!feedback || !form) return;
    // Reveal a result below the fold without pulling readers back to a form
    // they have already scrolled past while waiting for the response.
    const bounds = form.getBoundingClientRect();
    if (bounds.top < innerHeight && bounds.bottom > 0) {
      feedback.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [message]);

  return (
    <p
      ref={ref}
      role={role}
      className={className}
      style={{ scrollMarginBlock: "80px 16px" }}
    >
      {message}
    </p>
  );
}
