"use client";

import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import {
  CredentialSealBadge,
} from "@/components/Credential3DBadges";
import Tilt3DCard from "@/components/Tilt3DCard";
import { CREDENTIALS, CredentialItem } from "@/data/portfolio";
import { COLORS, sharedStyles } from "@/theme/rnTheme";

const TABS = ["All", "Certification", "Course", "Training", "Achievement"] as const;

function getKindColor(kind: CredentialItem["kind"]) {
  switch (kind) {
    case "Certification":
      return "#a97291";
    case "Training":
      return "#c9837f";
    case "Course":
      return "#a97291";
    case "Achievement":
      return "#b45309";
  }
}

export default function CertificationsSection() {
  const width = useHydratedWidth();
  const isDesktop = width >= 900;
  const isTwoCol = width >= 640;
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("All");

  const items =
    activeTab === "All"
      ? CREDENTIALS
      : CREDENTIALS.filter((c) => c.kind === activeTab);

  return (
    <View id="certifications" style={sharedStyles.sectionContainer}>
      {/* Centered Header */}
      <View style={styles.centeredHeader}>
        <Text style={styles.bigTitle}>Certifications &amp; Achievements</Text>
        <Text style={styles.subCaption}>
          Verified cloud credentials, technical courses, and leadership honors
        </Text>
      </View>

      {/* Filter Pills */}
      <View style={styles.tabRow}>
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabBtn, active && styles.tabBtnActive]}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>
                {tab === "All" ? "All" : tab === "Training" ? "Training" : `${tab}s`}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Compact 3D Beveled Floating-Seal Credential Grid */}
      <div className="mx-auto w-full max-w-4xl">
        <View style={styles.grid}>
          {items.map((item) => {
            const kindColor = getKindColor(item.kind);
            return (
              <div
                key={item.id}
                className="pt-2.5"
                style={{
                  width: isDesktop ? "31.8%" : isTwoCol ? "48.6%" : "100%",
                }}
              >
                <Tilt3DCard className="h-full">
                  <div className="group relative flex h-full min-h-[116px] flex-col justify-between rounded-xl border border-[#a97291]/25 border-b-4 border-b-[#a97291]/55 bg-gradient-to-br from-white via-[#fdf6f8] to-[#f7b7c2]/25 p-3.5 shadow-[0_10px_22px_rgba(169,114,145,0.16)] ring-1 ring-inset ring-white/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(169,114,145,0.25)]">
                    {/* Top Row: Pop-out 3D Seal Medallion + Kind Pill */}
                    <div className="mb-2 flex items-center justify-between">
                      <div className="-mt-6 flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/90 shadow-[0_8px_16px_rgba(169,114,145,0.28)] transition-transform duration-300 group-hover:scale-110">
                        <CredentialSealBadge id={item.id} />
                      </div>
                      <View style={styles.badge}>
                        <Text style={[styles.badgeText, { color: kindColor }]}>
                          {item.kind}
                        </Text>
                      </View>
                    </div>

                    {/* Title & Issuer */}
                    <div>
                      <Text style={styles.title} numberOfLines={2}>
                        {item.title}
                      </Text>
                      <Text style={styles.issuer}>
                        {item.issuer}
                        {item.year ? ` • ${item.year}` : ""}
                      </Text>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            );
          })}
        </View>
      </div>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredHeader: {
    alignItems: "center",
    marginBottom: 18,
  },
  bigTitle: {
    color: COLORS.textPrimary,
    fontSize: 34,
    fontWeight: "300",
    marginBottom: 4,
    textAlign: "center",
  },
  subCaption: {
    color: COLORS.textMuted,
    fontSize: 13.5,
    textAlign: "center",
  },
  tabRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginBottom: 24,
  },
  tabBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  tabBtnActive: {
    borderColor: COLORS.purple,
    backgroundColor: COLORS.purple,
  },
  tabText: {
    color: COLORS.textMuted,
    fontSize: 12.5,
    fontWeight: "600",
  },
  tabTextActive: {
    color: "#ffffff",
  },
  bentoRow: {
    gap: 20,
    alignItems: "stretch",
    justifyContent: "space-between",
  },
  trophyCard: {
    height: "100%",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.borderPurple,
    backgroundColor: "rgba(255, 255, 255, 0.86)",
    padding: 22,
    alignItems: "center",
    justifyContent: "space-between",
  },
  trophyTopBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "rgba(246, 196, 224, 0.45)",
    borderWidth: 1,
    borderColor: COLORS.borderCyan,
  },
  trophyBadgeText: {
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  trophyCount: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 4,
  },
  trophyDesc: {
    color: COLORS.textMuted,
    fontSize: 12.5,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 6,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "flex-start",
    alignContent: "flex-start",
  },
  card: {
    height: "100%",
    minHeight: 148,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "#ffffff",
    padding: 16,
    justifyContent: "space-between",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sealMedallion: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: "#a97291",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: "#fdf1f4",
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  badgeText: {
    fontSize: 10.5,
    fontWeight: "700",
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 12.5,
    fontWeight: "700",
    lineHeight: 17,
    marginBottom: 4,
  },
  issuer: {
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: "600",
  },
});
