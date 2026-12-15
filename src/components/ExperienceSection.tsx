"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  X,
} from "lucide-react";
import Tilt3DCard from "@/components/Tilt3DCard";
import { EXPERIENCES, ExperienceItem } from "@/data/portfolio";
import { COLORS, sharedStyles } from "@/theme/rnTheme";

export default function ExperienceSection() {
  const width = useHydratedWidth();
  const isDesktop = width >= 880;
  const isCompact = width < 520;
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = selectedExp ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedExp]);

  const fullTime = EXPERIENCES.filter((e) => e.type === "Full-Time");

  return (
    <View id="experience" style={sharedStyles.sectionContainer}>
      {/* Centered Header matching Screenshot 5 */}
      <View style={styles.centeredHeader}>
        <Text style={styles.bigTitle}>Experience</Text>
        <Text style={styles.subCaption}>
          Check Journey Through My Professional Milestones :)
        </Text>
      </View>

      {/* Centered Compact 2-Column Experience Showcase */}
      <div className="mx-auto w-full max-w-4xl">
        <View
          style={[
            styles.splitRow,
            {
              flexDirection: isDesktop ? "row" : "column",
              alignItems: isDesktop ? "center" : "stretch",
            },
          ]}
        >
          {/* Left: Clean Minimal Experience Card */}
          <View style={[styles.expCol, { width: isDesktop ? "54%" : "100%" }]}>
            {fullTime.map((exp) => (
              <Tilt3DCard key={exp.id} className="w-full">
                <Pressable
                  onPress={() => setSelectedExp(exp)}
                  style={[
                    styles.expCard,
                    { width: "100%", padding: isCompact ? 18 : 24 },
                  ]}
                  accessibilityRole="button"
                >
                  <View style={styles.expTopRow}>
                    <View style={styles.expLeft}>
                      <View style={styles.expCircle}>
                        <Briefcase size={20} color="#ffffff" />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.expCompany}>{exp.company}</Text>
                        <Text style={styles.expRole}>{exp.role}</Text>
                        <Text style={styles.expDuration}>{exp.duration}</Text>
                      </View>
                    </View>

                    <View
                      style={[
                        styles.expRight,
                        isCompact && { alignItems: "flex-start", width: "100%" },
                      ]}
                    >
                      <Text style={styles.expLocation}>
                        {exp.location || "Hyderabad, India"}
                      </Text>
                      <View style={styles.viewDetailsRow}>
                        <Text style={styles.viewDetailsText}>View Details</Text>
                        <ArrowUpRight size={14} color={COLORS.purpleLight} />
                      </View>
                    </View>
                  </View>
                </Pressable>
              </Tilt3DCard>
            ))}
          </View>

          {/* Right: Compact Centered 3D Tilt AI Workstation Image */}
          <div className="w-full" style={{ width: isDesktop ? "42%" : "100%" }}>
            <Tilt3DCard className="w-full">
              <div className="overflow-hidden rounded-2xl border border-[#a97291]/25 bg-white/90 p-1.5 shadow-[0_14px_32px_rgba(169,114,145,0.2)]">
                <img
                  src="/images/experience-ai.jpg"
                  alt="Software & AI Engineering Workspace"
                  className="h-44 w-full rounded-xl object-cover"
                />
              </div>
            </Tilt3DCard>
          </div>
        </View>
      </div>

      {/* Right-Side Slide-Out Drawer for Experience Details */}
      {selectedExp &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex justify-end bg-[#2a1620]/45 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedExp(null)}
          >
            <div
              className="h-full w-full max-w-lg overflow-y-auto border-l border-[#a97291]/30 bg-[#fdf1f4] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <View style={styles.drawerHeader}>
                <View style={styles.expCircle}>
                  <Briefcase size={18} color="#ffffff" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.drawerType}>{selectedExp.type}</Text>
                  <Text style={styles.drawerTitle}>{selectedExp.role}</Text>
                  <Text style={styles.drawerCompany}>
                    {selectedExp.company} • {selectedExp.duration}
                  </Text>
                </View>
                <Pressable
                  onPress={() => setSelectedExp(null)}
                  style={styles.closeBtn}
                >
                  <X size={18} color={COLORS.textPrimary} />
                </Pressable>
              </View>

              <View style={styles.drawerSection}>
                <Text style={styles.drawerLabel}>WORK AREAS &amp; SCOPE</Text>
                <View style={styles.listGap}>
                  {selectedExp.highlights.map((item) => (
                    <View key={item} style={styles.listRow}>
                      <CheckCircle2 size={16} color={COLORS.purpleLight} />
                      <Text style={styles.listText}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {selectedExp.projects && selectedExp.projects.length > 0 && (
                <View style={styles.drawerSection}>
                  <Text style={styles.drawerLabel}>APPLICATION CONTEXT</Text>
                  <View style={styles.listGap}>
                    {selectedExp.projects.map((p) => (
                      <View key={p.name} style={styles.contextBox}>
                        <Text style={styles.contextName}>{p.name}</Text>
                        <Text style={styles.contextDesc}>{p.detail}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </div>
          </div>,
          document.body
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  centeredHeader: {
    alignItems: "center",
    marginBottom: 40,
  },
  bigTitle: {
    color: COLORS.textPrimary,
    fontSize: 38,
    fontWeight: "300",
    marginBottom: 6,
  },
  subCaption: {
    color: COLORS.textMuted,
    fontSize: 13.5,
    textAlign: "center",
  },
  splitRow: {
    gap: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  workstationCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.borderPurple,
    backgroundColor: COLORS.bgCard,
    padding: 24,
    alignItems: "center",
  },
  windowDots: {
    flexDirection: "row",
    gap: 6,
    alignSelf: "flex-start",
    marginBottom: 18,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 99,
  },
  codeIconWrap: {
    width: 62,
    height: 62,
    borderRadius: 16,
    backgroundColor: "rgba(246, 196, 224, 0.38)",
    borderWidth: 1,
    borderColor: COLORS.borderPurple,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  workstationTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  workstationSub: {
    color: COLORS.textMuted,
    fontSize: 12.5,
    textAlign: "center",
    lineHeight: 19,
  },
  expCol: {
    gap: 14,
    justifyContent: "center",
  },
  expCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.25)",
    borderBottomWidth: 3,
    borderBottomColor: "rgba(169, 114, 145, 0.45)",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: 24,
    justifyContent: "center",
  },
  expTopRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  expSummaryList: {
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  expBulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  expBulletText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  expTagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  expTagPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#fdf1f4",
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.28)",
  },
  expTagText: {
    color: COLORS.purple,
    fontSize: 11.5,
    fontWeight: "700",
  },
  expLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
    minWidth: 180,
  },
  expCircle: {
    width: 46,
    height: 46,
    borderRadius: 999,
    backgroundColor: COLORS.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  expCompany: {
    color: COLORS.textMuted,
    fontSize: 12.5,
    fontWeight: "600",
  },
  expRole: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: "800",
  },
  expDuration: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  expRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  expLocation: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: "600",
  },
  viewDetailsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  viewDetailsText: {
    color: COLORS.purpleLight,
    fontSize: 12.5,
    fontWeight: "700",
  },
  subSectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  internshipGrid: {
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "space-between",
  },
  internCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.bgCard,
    padding: 20,
  },
  internTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 4,
  },
  internRole: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: "700",
  },
  internDuration: {
    color: COLORS.cyanLight,
    fontSize: 12,
    fontWeight: "700",
  },
  internCompany: {
    color: COLORS.purpleLight,
    fontSize: 13.5,
    fontWeight: "600",
    marginBottom: 8,
  },
  internDesc: {
    color: COLORS.textMuted,
    fontSize: 13.5,
    lineHeight: 20,
  },
  drawerHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 24,
  },
  drawerType: {
    color: COLORS.purpleLight,
    fontSize: 11.5,
    fontWeight: "700",
  },
  drawerTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: "800",
  },
  drawerCompany: {
    color: COLORS.textMuted,
    fontSize: 12.5,
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  drawerSection: {
    marginBottom: 22,
  },
  drawerLabel: {
    color: COLORS.textMuted,
    fontSize: 11.5,
    fontWeight: "800",
    letterSpacing: 1.4,
    marginBottom: 12,
  },
  listGap: {
    gap: 10,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  listText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20,
  },
  contextBox: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "rgba(255, 255, 255, 0.78)",
    padding: 14,
  },
  contextName: {
    color: COLORS.cyanLight,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },
  contextDesc: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
});
