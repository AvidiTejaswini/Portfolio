"use client";

import { useEffect, useState } from "react";

/**
 * Returns the CSS layout viewport width (matching @media queries even under
 * mobile "Desktop site" zoom where visualViewport scaling differs) with a
 * consistent SSR default to prevent React hydration mismatches.
 */
export function useHydratedWidth(ssrDefault = 1200): number {
  const [width, setWidth] = useState<number>(ssrDefault);

  useEffect(() => {
    const readWidth = () => {
      const w = window.innerWidth || document.documentElement.clientWidth;
      if (w > 0) setWidth(w);
    };

    readWidth();
    window.addEventListener("resize", readWidth, { passive: true });
    return () => window.removeEventListener("resize", readWidth);
  }, []);

  return width;
}
