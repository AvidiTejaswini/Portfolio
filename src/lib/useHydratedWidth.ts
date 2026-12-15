"use client";

import { useEffect, useState } from "react";
import { useWindowDimensions } from "react-native";

/**
 * Returns a consistent viewport width during SSR and initial client hydration
 * to prevent React hydration mismatches with React Native Web's useWindowDimensions().
 */
export function useHydratedWidth(ssrDefault = 1200): number {
  const { width } = useWindowDimensions();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && width > 0 ? width : ssrDefault;
}
