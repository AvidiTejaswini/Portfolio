"use client";

import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import { Briefcase, Cpu, FolderGit2, Home, Mail } from "lucide-react";
import { COLORS } from "@/theme/rnTheme";

const TABS = [
  { id: "top", label: "Home", icon: Home },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function BottomTabBar() {
  const width = useHydratedWidth();
  const isMobile = width < 960;

  const jumpTo = (id: string) => {
    if (typeof document === "undefined") return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  if (!isMobile) return null;

  return (
    <View style={styles.bar} accessibilityRole="tablist">
      {TABS.map((tab) => {
        const IconComponent = tab.icon;
        return (
          <Pressable
            key={tab.id}
            onPress={() => jumpTo(tab.id)}
            style={styles.tabItem}
            accessibilityRole="tab"
          >
            <IconComponent size={18} color={COLORS.cyanLight} />
            <Text style={styles.tabLabel}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "fixed" as unknown as "relative",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 45,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: "rgba(253, 241, 244, 0.95)",
    borderTopWidth: 1,
    borderTopColor: "rgba(169, 114, 145, 0.25)",
    backdropFilter: "blur(14px)",
  } as Record<string, unknown>,
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tabLabel: {
    color: COLORS.textSecondary,
    fontSize: 10.5,
    fontWeight: "600",
  },
});
