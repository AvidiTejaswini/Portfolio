"use client";

import React from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import { COLORS } from "@/theme/rnTheme";

export default function Footer() {
  const width = useHydratedWidth();
  const isMobile = width < 900;

  return (
    <View
      style={[styles.footer, isMobile && { paddingBottom: 92 }]}
      accessibilityRole="contentinfo"
    >
      <View
        style={[
          styles.container,
          isMobile && { justifyContent: "center", flexDirection: "column" },
        ]}
      >
        <View style={styles.left}>
          <Text style={styles.brand}>AT</Text>
          <Text style={styles.name}>
            {PROFILE.name} | {PROFILE.currentRole}
          </Text>
        </View>

        <Text style={styles.center}>Code • Create • Innovate</Text>

        <View style={styles.links}>
          <Pressable
            onPress={() => Linking.openURL(PROFILE.linkedin)}
            style={styles.iconBtn}
            accessibilityLabel="LinkedIn"
          >
            <LinkedinIcon size={16} color={COLORS.textPrimary} />
          </Pressable>
          <Pressable
            onPress={() => Linking.openURL(PROFILE.github)}
            style={styles.iconBtn}
            accessibilityLabel="GitHub"
          >
            <GithubIcon size={16} color={COLORS.textPrimary} />
          </Pressable>
          <Pressable
            onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}
            style={styles.iconBtn}
            accessibilityLabel="Email"
          >
            <Mail size={16} color={COLORS.textPrimary} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    backgroundColor: "rgba(255, 245, 247, 0.92)",
    paddingVertical: 22,
  },
  container: {
    maxWidth: 1220,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  brand: {
    color: COLORS.purple,
    fontSize: 18,
    fontWeight: "900",
    fontStyle: "italic",
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 13.5,
    fontWeight: "700",
  },
  center: {
    color: COLORS.textMuted,
    fontSize: 12.5,
    fontWeight: "600",
    letterSpacing: 1,
  },
  links: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
});
