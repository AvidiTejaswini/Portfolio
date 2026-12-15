"use client";

import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { ArrowUp } from "lucide-react";
import { COLORS } from "@/theme/rnTheme";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <Pressable
      onPress={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={styles.button}
      accessibilityRole="button"
      accessibilityLabel="Back to top"
    >
      <ArrowUp size={18} color="#ffffff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "fixed" as unknown as "absolute",
    right: 22,
    bottom: 24,
    zIndex: 40,
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.blue,
    borderWidth: 1,
    borderColor: "rgba(147, 197, 253, 0.45)",
    alignItems: "center",
    justifyContent: "center",
  } as Record<string, unknown>,
});
