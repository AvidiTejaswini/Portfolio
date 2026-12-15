"use client";

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Tilt3DCard from "@/components/Tilt3DCard";
import { PROFILE } from "@/data/portfolio";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import { COLORS, sharedStyles } from "@/theme/rnTheme";

export default function AboutSection() {
  const width = useHydratedWidth();
  const isMobile = width < 768;

  return (
    <View id="about" style={sharedStyles.sectionContainer}>
      {/* Centered Header */}
      <View style={styles.centeredHeader}>
        <Text style={styles.bigTitle}>About Me</Text>
        <Text style={styles.subCaption}>Get to know me :)</Text>
      </View>

      {/* Perfectly Aligned 2-Column Editorial + Side 3D Image Layout */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-14">
        {/* Left: Perfectly Aligned 3D Portrait */}
        <div className="flex w-full shrink-0 items-center justify-center md:w-[320px]">
          <Tilt3DCard className="flex items-center justify-center">
            <div className="relative flex items-center justify-center p-2 [perspective:900px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-40 w-64 -rotate-12 rounded-[100%] border-2 border-[#c9837f]/55 shadow-[0_0_24px_rgba(169,114,145,0.3)] sm:h-52 sm:w-80"
              />
              <div className="relative z-10 h-[240px] w-[240px] overflow-hidden rounded-3xl border-2 border-[#f7b7c2] bg-gradient-to-br from-white via-[#fdf1f4] to-[#f6c4e0]/35 p-3 shadow-[0_20px_42px_rgba(169,114,145,0.28)] sm:h-[300px] sm:w-[300px]">
                <img
                  src="/images/avatar-3d.png"
                  alt="Avidi Tejaswini"
                  className="h-full w-full rounded-2xl object-contain"
                />
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* Right: Clean Editorial Bio */}
        <div className="w-full flex-1">
          <View style={styles.contentStack}>
            <Text style={styles.whoLabel}>Who am I?</Text>

            <Text
              style={[
                styles.headline,
                isMobile && { fontSize: 22, lineHeight: 30 },
              ]}
            >
              I&apos;m {PROFILE.name}, a Full Stack &amp; AI Developer.
            </Text>

            <Text
              style={[
                styles.bodyText,
                { textAlign: isMobile ? "left" : "justify" },
              ]}
            >
              I am {PROFILE.name}, a creative problem solver and quick learner
              passionate about building fast, reliable web, mobile, and
              AI-powered applications. With strong expertise in Python, Java,
              JavaScript, React.js, React Native, Node.js, Express.js, FastAPI,
              MongoDB, and PostgreSQL, I work on full-stack products across
              Healthcare (SwasthPro), Enterprise HRM, and B2B/B2C E-Commerce
              (Mushroom Mandi) at {PROFILE.company}
            </Text>

            <Text
              style={[
                styles.bodyText,
                { textAlign: isMobile ? "left" : "justify" },
              ]}
            >
              I hold a Bachelor of Technology (B.Tech) in Computer Science and
              Engineering from Srinivasa Institute of Engineering and Technology
              (2021–2025, CGPA: 8.70) with a Minor in Electronics &amp;
              Communication Engineering. With hands-on experience in AI/ML, NLP
              (TensorFlow, Scikit-learn), Generative AI (LLMs, RAG, LangChain,
              LangGraph, AI Agents), Docker, AWS, and Microsoft Azure, I am
              dedicated to delivering scalable, user-centric software. Let&apos;s
              connect and bring your ideas to life!
            </Text>

            <View style={styles.bottomLine} />
          </View>
        </div>
      </div>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredHeader: {
    alignItems: "center",
    marginBottom: 34,
  },
  bigTitle: {
    color: COLORS.textPrimary,
    fontSize: 38,
    fontWeight: "300",
    marginBottom: 4,
    textAlign: "center",
  },
  subCaption: {
    color: COLORS.textMuted,
    fontSize: 13.5,
    textAlign: "center",
  },
  contentStack: {
    gap: 14,
  },
  whoLabel: {
    color: COLORS.purple,
    fontSize: 15,
    fontWeight: "600",
  },
  headline: {
    color: COLORS.textPrimary,
    fontSize: 26,
    fontWeight: "800",
    lineHeight: 34,
    marginBottom: 4,
  },
  bodyText: {
    color: COLORS.textSecondary,
    fontSize: 14.5,
    lineHeight: 23,
    textAlign: "justify",
  },
  bottomLine: {
    height: 1,
    backgroundColor: COLORS.borderSubtle,
    marginTop: 12,
  },
});
