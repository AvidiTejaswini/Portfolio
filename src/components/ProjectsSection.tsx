"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import {
  MushroomMandi3DBanner,
  Project3DIllustration,
} from "@/components/Project3DIcons";
import Tilt3DCard from "@/components/Tilt3DCard";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { COLORS, sharedStyles } from "@/theme/rnTheme";

const FILTERS = [
  "Company Projects",
  "Academic Projects",
  "Internships",
] as const;

const PROJECT_RENDER_IMAGES: Record<string, string> = {
  swasthpro: "/images/projects/swasthpro.jpg",
  hrm: "/images/projects/hrm.jpg",
  smartkart: "/images/projects/commerce.jpg",
  "mental-health-nlp": "/images/projects/nlp-brain.jpg",
  "intern-aws-aiml": "/images/projects/nlp-brain.jpg",
};

export default function ProjectsSection() {
  const width = useHydratedWidth();
  const isThreeCol = width >= 980;
  const isTwoCol = width >= 660;
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>(
    "Company Projects"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const visibleProjects =
    filter === "Company Projects"
      ? PROJECTS.filter((project) => project.group === "Company")
      : filter === "Academic Projects"
        ? PROJECTS.filter((project) => project.group === "Academic")
        : PROJECTS.filter((project) => project.group === "Internship");

  return (
    <View id="projects" style={sharedStyles.sectionContainer}>
      {/* Serif Header matching Model 2 */}
      <View style={styles.centeredHeader}>
        <Text style={styles.bigTitle}>Projects</Text>
        <Text style={styles.subCaption}>
          Curated works and digital solutions
        </Text>
      </View>

      {/* Subtle Filter Pills */}
      <View style={styles.filterRow}>
        {FILTERS.map((tab) => {
          const active = filter === tab;
          return (
            <Pressable
              key={tab}
              onPress={() => setFilter(tab)}
              style={[styles.filterBtn, active && styles.filterBtnActive]}
            >
              <Text
                style={[styles.filterText, active && styles.filterTextActive]}
              >
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Model 2 Stage: 3 Cards with Curved Wave Top + Centered 3D Glass Icon + 3D Glass Shelf */}
      <div className="relative mx-auto w-full max-w-5xl pt-2">
        <View
          style={[
            styles.featuredGrid,
            { flexDirection: isTwoCol ? "row" : "column" },
          ]}
        >
          {visibleProjects.map((project) => {
            const desktopWidth =
              visibleProjects.length === 4 ? "23.4%" : "31.6%";

            return (
              <div
                key={project.id}
                style={{
                  width: isThreeCol
                    ? desktopWidth
                    : isTwoCol
                      ? "48.5%"
                      : "100%",
                  zIndex: 10,
                }}
              >
                <Tilt3DCard className="h-full">
                  <Pressable
                    onPress={() => setSelectedProject(project)}
                    style={[
                      styles.projectCard,
                      { width: "100%", height: "100%" },
                    ]}
                    accessibilityRole="button"
                  >
                    {/* Curved Mauve-to-Peach Wave Banner with 3D Render or Full-Bleed 3D Scene */}
                    <div className="group relative h-40 w-full overflow-hidden rounded-t-[20px]">
                      {project.id === "mushroom-mandi" ? (
                        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                          <MushroomMandi3DBanner />
                        </div>
                      ) : PROJECT_RENDER_IMAGES[project.id] ? (
                        <img
                          src={PROJECT_RENDER_IMAGES[project.id]}
                          alt={`${project.title} 3D visual`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                          <Project3DIllustration id={project.id} />
                        </div>
                      )}
                      {/* Smooth concave white wave cutout */}
                      <svg
                        viewBox="0 0 400 60"
                        preserveAspectRatio="none"
                        className="absolute bottom-0 left-0 h-10 w-full"
                      >
                        <path
                          d="M0,14 Q200,66 400,14 L400,60 L0,60 Z"
                          fill="#ffffff"
                        />
                      </svg>
                    </div>

                    {/* Clean Minimal Card Body */}
                    <View style={styles.cardBody}>
                      <Text style={styles.cardTitle}>{project.title}</Text>
                      <Text style={styles.cardDesc} numberOfLines={3}>
                        {project.description}
                      </Text>

                      <View style={styles.techRow}>
                        {project.techStack.slice(0, 3).map((tech) => (
                          <View key={tech} style={styles.techBadge}>
                            <Text style={styles.techText}>{tech}</Text>
                          </View>
                        ))}
                      </View>

                      <View style={styles.detailsRow}>
                        <Text style={styles.detailsLinkText}>Details</Text>
                        <ArrowRight size={14} color="#4b2c3b" />
                      </View>
                    </View>
                  </Pressable>
                </Tilt3DCard>
              </div>
            );
          })}
        </View>

        {/* 3D Frosted Glass Shelf Stage right beneath the cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 mt-3 mx-auto h-7 w-full rounded-b-2xl rounded-t-sm border border-white/90 bg-gradient-to-b from-white/95 via-[#fdf1f4]/90 to-[#f4d1cc]/85 shadow-[0_20px_40px_rgba(169,114,145,0.3)]"
        />
      </div>

      {/* Right-Side Slide-Out Drawer Popup rendered in Portal above all sections */}
      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex justify-end bg-[#2a1620]/45 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="h-full w-full max-w-lg overflow-y-auto border-l border-[#a97291]/30 bg-[#fdf1f4] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <View style={styles.drawerHeader}>
                <View style={styles.drawerHeaderLeft}>
                  <View style={styles.drawerIconBox}>
                    <Layers size={18} color="#ffffff" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.drawerCat}>
                      {selectedProject.group} • {selectedProject.category}
                    </Text>
                    <Text style={styles.drawerTitle}>
                      {selectedProject.title}
                    </Text>
                    <Text style={styles.drawerSubtitle}>
                      {selectedProject.subtitle}
                    </Text>
                  </View>
                </View>

                <Pressable
                  onPress={() => setSelectedProject(null)}
                  style={styles.closeBtn}
                  accessibilityLabel="Close project details"
                >
                  <X size={18} color={COLORS.textPrimary} />
                </Pressable>
              </View>

              <div
                className="my-5 flex h-28 w-full flex-col justify-between rounded-xl border border-white/25 p-4"
                style={{
                  background: `linear-gradient(135deg, ${selectedProject.accentFrom}, ${selectedProject.accentTo})`,
                }}
              >
                <span className="self-start rounded-full bg-white/20 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white">
                  {selectedProject.category}
                </span>
                <div className="flex items-center justify-between">
                  <div className="h-2 w-28 rounded-full bg-white/45" />
                  {selectedProject.period && (
                    <span className="text-xs font-semibold text-white/90">
                      {selectedProject.period}
                    </span>
                  )}
                </div>
              </div>

              <Text style={styles.drawerDesc}>{selectedProject.description}</Text>

              <Text style={styles.drawerSectionHeading}>
                KEY CONTRIBUTIONS &amp; FEATURES
              </Text>
              <View style={styles.drawerList}>
                {selectedProject.highlights.map((h) => (
                  <View key={h} style={styles.drawerListItem}>
                    <CheckCircle2 size={16} color={COLORS.purpleLight} />
                    <Text style={styles.drawerListText}>{h}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.drawerSectionHeading}>FULL TECH STACK</Text>
              <View style={styles.techRow}>
                {selectedProject.techStack.map((tech) => (
                  <View key={tech} style={styles.techBadge}>
                    <Text style={styles.techText}>{tech}</Text>
                  </View>
                ))}
              </View>

              {selectedProject.githubUrl && (
                <View style={{ marginTop: 22 }}>
                  <Pressable
                    onPress={() => Linking.openURL(selectedProject.githubUrl!)}
                    style={styles.githubBtn}
                  >
                    <GithubIcon size={15} color="#ffffff" />
                    <Text style={styles.githubBtnText}>
                      Open GitHub Repository
                    </Text>
                    <ExternalLink size={13} color="#ffffff" />
                  </Pressable>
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
    marginBottom: 16,
  },
  bigTitle: {
    color: "#3f172b",
    fontFamily: "Georgia, serif",
    fontSize: 38,
    fontWeight: "700",
    marginBottom: 4,
  },
  subCaption: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginBottom: 24,
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  filterBtnActive: {
    borderColor: COLORS.purple,
    backgroundColor: COLORS.purple,
  },
  filterText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: "600",
  },
  filterTextActive: {
    color: "#ffffff",
  },
  featuredGrid: {
    flexWrap: "wrap",
    gap: 18,
    justifyContent: "center",
  },
  projectCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.22)",
    backgroundColor: "#ffffff",
    overflow: "hidden",
    minHeight: 370,
  },
  cardBody: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    flex: 1,
  },
  cardTitle: {
    color: "#2a1620",
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 6,
  },
  cardDesc: {
    color: "#6b4858",
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 14,
  },
  techRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 6,
    marginBottom: 14,
  },
  techBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#f8e4e6",
  },
  techText: {
    color: "#5a3244",
    fontSize: 11,
    fontWeight: "600",
  },
  detailsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: "auto" as unknown as number,
  },
  detailsLinkText: {
    color: "#2a1620",
    fontSize: 13.5,
    fontWeight: "700",
  },
  drawerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  drawerHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  drawerIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  drawerCat: {
    color: COLORS.purpleLight,
    fontSize: 11.5,
    fontWeight: "700",
  },
  drawerTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: "800",
  },
  drawerSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12.5,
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
  drawerDesc: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
  },
  drawerSectionHeading: {
    color: COLORS.textMuted,
    fontSize: 11.5,
    fontWeight: "800",
    letterSpacing: 1.4,
    marginBottom: 12,
  },
  drawerList: {
    gap: 10,
    marginBottom: 22,
  },
  drawerListItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  drawerListText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20,
  },
  githubBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.blue,
  },
  githubBtnText: {
    color: "#ffffff",
    fontSize: 13.5,
    fontWeight: "700",
  },
});
