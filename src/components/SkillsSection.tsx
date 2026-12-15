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
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Link2,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { COLORS, sharedStyles } from "@/theme/rnTheme";

interface SkillItem {
  name: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  color: string;
}

interface SkillTheme {
  accent: string;
  accentGradient: string;
  cardBg: string;
  borderColor: string;
  borderInactive: string;
  shadow: string;
  chipBg: string;
  chipBorder: string;
}

interface SkillSlide {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  theme: SkillTheme;
  skills: SkillItem[];
}

const COMPACT_SKILL_SLIDES: SkillSlide[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Web & Mobile UI Architecture",
    icon: Layers,
    theme: {
      accent: "#0ea5e9",
      accentGradient: "linear-gradient(90deg, #0284c7, #38bdf8)",
      cardBg: "linear-gradient(145deg, #ffffff 0%, #e0f2fe 55%, #bae6fd 100%)",
      borderColor: "rgba(14, 165, 233, 0.5)",
      borderInactive: "rgba(14, 165, 233, 0.3)",
      shadow: "0 20px 45px rgba(14, 165, 233, 0.25)",
      chipBg: "rgba(255, 255, 255, 0.94)",
      chipBorder: "rgba(14, 165, 233, 0.35)",
    },
    skills: [
      { name: "React.js", icon: Code2, color: "#0ea5e9" },
      { name: "React Native", icon: Smartphone, color: "#6366f1" },
      { name: "Next.js", icon: Globe, color: "#0f172a" },
      { name: "TypeScript", icon: FileCode2, color: "#2563eb" },
      { name: "JavaScript (ES6+)", icon: Terminal, color: "#eab308" },
      { name: "Tailwind CSS", icon: Sparkles, color: "#06b6d4" },
      { name: "Material UI", icon: Layers, color: "#0284c7" },
      { name: "HTML5 & CSS3", icon: Code2, color: "#f97316" },
    ],
  },
  {
    id: "backend-api",
    title: "Backend & APIs",
    subtitle: "Server Runtime & API Design",
    icon: Server,
    theme: {
      accent: "#ec4899",
      accentGradient: "linear-gradient(90deg, #db2777, #f472b6)",
      cardBg: "linear-gradient(145deg, #ffffff 0%, #fce7f3 55%, #fbcfe8 100%)",
      borderColor: "rgba(236, 72, 153, 0.5)",
      borderInactive: "rgba(236, 72, 153, 0.3)",
      shadow: "0 20px 45px rgba(236, 72, 153, 0.25)",
      chipBg: "rgba(255, 255, 255, 0.94)",
      chipBorder: "rgba(236, 72, 153, 0.35)",
    },
    skills: [
      { name: "Node.js", icon: Server, color: "#10b981" },
      { name: "Express.js", icon: Terminal, color: "#4b2c3b" },
      { name: "RESTful APIs", icon: Link2, color: "#a97291" },
      { name: "GraphQL", icon: Cpu, color: "#e11d48" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational & NoSQL Storage",
    icon: Database,
    theme: {
      accent: "#10b981",
      accentGradient: "linear-gradient(90deg, #059669, #34d399)",
      cardBg: "linear-gradient(145deg, #ffffff 0%, #d1fae5 55%, #a7f3d0 100%)",
      borderColor: "rgba(16, 185, 129, 0.5)",
      borderInactive: "rgba(16, 185, 129, 0.3)",
      shadow: "0 20px 45px rgba(16, 185, 129, 0.25)",
      chipBg: "rgba(255, 255, 255, 0.94)",
      chipBorder: "rgba(16, 185, 129, 0.35)",
    },
    skills: [
      { name: "MongoDB", icon: Database, color: "#10b981" },
      { name: "PostgreSQL", icon: Database, color: "#4f46e5" },
      { name: "SQL", icon: Server, color: "#0ea5e9" },
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    subtitle: "Serverless Deployment & Pipelines",
    icon: Cloud,
    theme: {
      accent: "#f97316",
      accentGradient: "linear-gradient(90deg, #ea580c, #fb923c)",
      cardBg: "linear-gradient(145deg, #ffffff 0%, #ffedd5 55%, #fed7aa 100%)",
      borderColor: "rgba(249, 115, 22, 0.5)",
      borderInactive: "rgba(249, 115, 22, 0.3)",
      shadow: "0 20px 45px rgba(249, 115, 22, 0.25)",
      chipBg: "rgba(255, 255, 255, 0.94)",
      chipBorder: "rgba(249, 115, 22, 0.35)",
    },
    skills: [
      { name: "GCP (Cloud Run)", icon: Cloud, color: "#2563eb" },
      { name: "CI/CD", icon: GitBranch, color: "#ea580c" },
    ],
  },
  {
    id: "ai-core",
    title: "AI/ML & Core Concepts",
    subtitle: "Intelligence & Engineering Practices",
    icon: BrainCircuit,
    theme: {
      accent: "#8b5cf6",
      accentGradient: "linear-gradient(90deg, #7c3aed, #c084fc)",
      cardBg: "linear-gradient(145deg, #ffffff 0%, #f3e8ff 55%, #e9d5ff 100%)",
      borderColor: "rgba(139, 92, 246, 0.5)",
      borderInactive: "rgba(139, 92, 246, 0.3)",
      shadow: "0 20px 45px rgba(139, 92, 246, 0.25)",
      chipBg: "rgba(255, 255, 255, 0.94)",
      chipBorder: "rgba(139, 92, 246, 0.35)",
    },
    skills: [
      { name: "Python", icon: FileCode2, color: "#3b82f6" },
      { name: "TensorFlow", icon: Cpu, color: "#f97316" },
      { name: "NLP", icon: BrainCircuit, color: "#a97291" },
      { name: "OOP", icon: Layers, color: "#8b5cf6" },
      { name: "SDLC", icon: ShieldCheck, color: "#10b981" },
      { name: "Agile", icon: Sparkles, color: "#ec4899" },
    ],
  },
];

export default function SkillsSection() {
  const width = useHydratedWidth();
  const isMobile = width < 760;
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedTab, setSelectedTab] = useState<string>("all");

  const total = COMPACT_SKILL_SLIDES.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <View id="skills" style={sharedStyles.sectionContainer}>
      <View style={styles.centeredHeader}>
        <View style={styles.eyebrowRow}>
          <View style={styles.eyebrowDot} />
          <Text style={styles.eyebrowText}>SKILLS &amp; EXPERTISE</Text>
        </View>
        <Text style={styles.bigTitle}>Skills</Text>
        <div className="my-2 h-1 w-12 rounded-full bg-gradient-to-r from-[#a97291] to-[#c9837f]" />
        <Text style={styles.subCaption}>
          Technologies &amp; architecture stack I work with :)
        </Text>
      </View>

      {/* Compact Pill Tabs matching reference */}
      <View style={styles.filterRow}>
        <Pressable
          onPress={() => {
            setSelectedTab("all");
            setActiveIndex(0);
          }}
          style={[
            styles.filterPill,
            selectedTab === "all" && styles.filterPillActive,
          ]}
        >
          <Text
            style={[
              styles.filterText,
              selectedTab === "all" && styles.filterTextActive,
            ]}
          >
            All
          </Text>
        </Pressable>
        {COMPACT_SKILL_SLIDES.map((slide, idx) => {
          const active = selectedTab === slide.id;
          return (
            <Pressable
              key={slide.id}
              onPress={() => {
                setSelectedTab(slide.id);
                setActiveIndex(idx);
              }}
              style={[styles.filterPill, active && styles.filterPillActive]}
            >
              <Text
                style={[styles.filterText, active && styles.filterTextActive]}
              >
                {slide.title}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* 5 Balanced 3D Coverflow Slides with Tech Icons */}
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-center">
        {!isMobile && (
          <Pressable
            onPress={prevSlide}
            style={styles.arrowBtn}
            accessibilityRole="button"
            accessibilityLabel="Previous skill category"
          >
            <ChevronLeft size={18} color={COLORS.textPrimary} />
          </Pressable>
        )}

        <div
          className={`relative flex w-full items-center justify-center overflow-hidden [perspective:1200px] ${
            isMobile ? "h-[280px]" : "h-[290px]"
          }`}
        >
          {COMPACT_SKILL_SLIDES.map((cat, idx) => {
            let offset = idx - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);
            const isVisible = isMobile ? absOffset === 0 : absOffset <= 1;
            const isCenter = offset === 0;

            const translateX = isMobile
              ? offset * 340
              : offset * (width < 1100 ? 270 : 335);
            const translateZ = isMobile ? 0 : isCenter ? 20 : -90;
            const rotateY = isMobile ? 0 : offset * -16;
            const scale = isCenter ? 1 : 0.9;
            const opacity = isVisible ? (isCenter ? 1 : 0.88) : 0;

            const HeaderIcon = cat.icon;

            return (
              <div
                key={cat.id}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={isVisible ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActiveIndex(idx);
                }}
                className="absolute w-[calc(100%-16px)] max-w-[340px] cursor-pointer transition-all duration-500 ease-out sm:w-[360px] sm:max-w-none"
                style={{
                  zIndex: 20 - absOffset,
                  opacity,
                  pointerEvents: isVisible ? "auto" : "none",
                  transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                }}
              >
                <div
                  className={`relative flex min-h-[225px] flex-col justify-start overflow-hidden rounded-2xl border backdrop-blur-md transition-shadow ${
                    isMobile ? "p-4" : "p-6"
                  }`}
                  style={{
                    background: cat.theme.cardBg,
                    borderColor: isCenter
                      ? cat.theme.borderColor
                      : cat.theme.borderInactive,
                    boxShadow: isCenter
                      ? cat.theme.shadow
                      : "0 10px 25px rgba(15, 23, 42, 0.08)",
                  }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ background: cat.theme.accentGradient }}
                  />
                  <View style={styles.cardHeader}>
                    <View
                      style={[
                        styles.iconSquare,
                        {
                          backgroundColor: cat.theme.accent,
                          borderColor: cat.theme.accent,
                        },
                      ]}
                    >
                      <HeaderIcon size={17} color="#ffffff" />
                    </View>
                    <View style={styles.cardTitleGroup}>
                      <Text style={styles.cardTitle}>{cat.title}</Text>
                      <Text style={styles.cardSubtitle}>{cat.subtitle}</Text>
                    </View>
                  </View>

                  <View style={styles.chipsWrap}>
                    {cat.skills.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <View
                          key={skill.name}
                          style={[
                            styles.skillChip,
                            {
                              backgroundColor: cat.theme.chipBg,
                              borderColor: cat.theme.chipBorder,
                            },
                          ]}
                        >
                          <SkillIcon size={13} color={skill.color} />
                          <Text style={styles.skillText}>{skill.name}</Text>
                        </View>
                      );
                    })}
                  </View>
                </div>
              </div>
            );
          })}
        </div>

        {!isMobile && (
          <Pressable
            onPress={nextSlide}
            style={styles.arrowBtn}
            accessibilityRole="button"
            accessibilityLabel="Next skill category"
          >
            <ChevronRight size={18} color={COLORS.textPrimary} />
          </Pressable>
        )}
      </div>

      {/* Pagination Dots (plus side arrows on mobile so the card never clips) */}
      <View style={styles.dotsRow}>
        {isMobile && (
          <Pressable
            onPress={prevSlide}
            style={[styles.arrowBtn, styles.mobileArrowBtn]}
            accessibilityRole="button"
            accessibilityLabel="Previous skill category"
          >
            <ChevronLeft size={16} color={COLORS.textPrimary} />
          </Pressable>
        )}
        {COMPACT_SKILL_SLIDES.map((cat, idx) => {
          const active = idx === activeIndex;
          return (
            <Pressable
              key={cat.id}
              onPress={() => setActiveIndex(idx)}
              style={[
                styles.dot,
                active && styles.dotActive,
                active && { backgroundColor: cat.theme.accent },
              ]}
              accessibilityLabel={`Show ${cat.title}`}
            />
          );
        })}
        {isMobile && (
          <Pressable
            onPress={nextSlide}
            style={[styles.arrowBtn, styles.mobileArrowBtn]}
            accessibilityRole="button"
            accessibilityLabel="Next skill category"
          >
            <ChevronRight size={16} color={COLORS.textPrimary} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredHeader: {
    alignItems: "center",
    marginBottom: 16,
  },
  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: "#c9837f",
  },
  eyebrowText: {
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.8,
  },
  bigTitle: {
    color: COLORS.textPrimary,
    fontSize: 34,
    fontWeight: "800",
    marginBottom: 2,
  },
  subCaption: {
    color: COLORS.textMuted,
    fontSize: 13.5,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginBottom: 18,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.25)",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
  },
  filterPillActive: {
    backgroundColor: COLORS.purple,
    borderColor: COLORS.purple,
  },
  filterText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: "600",
  },
  filterTextActive: {
    color: "#ffffff",
  },
  arrowBtn: {
    width: 38,
    height: 38,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.3)",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 30,
  },
  mobileArrowBtn: {
    width: 34,
    height: 34,
    marginHorizontal: 6,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  iconSquare: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "rgba(246, 196, 224, 0.45)",
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitleGroup: {
    flex: 1,
  },
  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: 16.5,
    fontWeight: "800",
  },
  cardSubtitle: {
    color: COLORS.textMuted,
    fontSize: 11.5,
    fontWeight: "500",
    marginTop: 1,
  },
  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },
  skillChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.22)",
  },
  skillText: {
    color: "#2a1620",
    fontSize: 11.5,
    fontWeight: "700",
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginTop: 10,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 99,
    backgroundColor: "rgba(169, 114, 145, 0.3)",
  },
  dotActive: {
    width: 24,
    backgroundColor: "#c9837f",
  },
});
