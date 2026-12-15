"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { COLORS } from "@/theme/rnTheme";

function FairSkinHeroImage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = "/images/hero-model3.jpg";
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      // Render at crisp 2x HiDPI resolution
      const w = 860;
      const h = 860;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, w, h);

      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      // 1. Fair skin tone adjustment on face, neck, hands, and ankles
      const inSkinRegion = (nx: number, ny: number) =>
        (nx >= 0.39 && nx <= 0.56 && ny >= 0.1 && ny <= 0.27) ||
        (nx >= 0.29 && nx <= 0.49 && ny >= 0.3 && ny <= 0.39) ||
        (nx >= 0.4 && nx <= 0.58 && ny >= 0.74 && ny <= 0.81);

      for (let y = 0; y < h; y++) {
        const ny = y / h;
        for (let x = 0; x < w; x++) {
          const nx = x / w;
          if (!inSkinRegion(nx, ny)) continue;

          const idx = (y * w + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const isWarmSkin =
            r > g &&
            g > b &&
            r - b >= 20 &&
            r >= 95 &&
            lum >= 78 &&
            lum <= 228;

          if (!isWarmSkin) continue;

          const warmth = Math.min(1, (r - b - 18) / 55);
          const midtone = Math.min(1, (lum - 75) / 55);
          const strength = warmth * midtone * 0.82;

          data[idx] = Math.min(255, Math.round(r + (248 - r) * 0.44 * strength));
          data[idx + 1] = Math.min(
            255,
            Math.round(g + (226 - g) * 0.5 * strength)
          );
          data[idx + 2] = Math.min(
            255,
            Math.round(b + (216 - b) * 0.56 * strength)
          );
        }
      }

      // 2. Crisp unsharp-mask clarity pass + gentle micro-contrast
      const copy = new Uint8ClampedArray(data);
      const amount = 0.45;
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = (y * w + x) * 4;
          for (let c = 0; c < 3; c++) {
            const center = copy[idx + c];
            const neighbors =
              (copy[((y - 1) * w + x) * 4 + c] +
                copy[((y + 1) * w + x) * 4 + c] +
                copy[(y * w + (x - 1)) * 4 + c] +
                copy[(y * w + (x + 1)) * 4 + c]) *
              0.25;
            const sharpened = center + (center - neighbors) * amount;
            // Subtle clarity contrast around midpoint
            const clarified = (sharpened - 128) * 1.05 + 128;
            data[idx + c] = Math.max(0, Math.min(255, Math.round(clarified)));
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setReady(true);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {!ready && (
        <img
          src="/images/hero-model3.jpg"
          alt="Avidi Tejaswini 3D Developer on Pedestal with Full Stack and AI Skills"
          style={{
            maskImage:
              "radial-gradient(circle at 50% 50%, black 80%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, black 80%, transparent 100%)",
          }}
          className="h-[260px] w-[260px] object-contain mix-blend-multiply sm:h-[400px] sm:w-[400px] lg:h-[430px] lg:w-[430px]"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-label="Avidi Tejaswini 3D Developer on Pedestal with React, Next.js, Node.js, GraphQL, MongoDB, PostgreSQL, GCP, and Python AI"
        style={{
          display: ready ? "block" : "none",
          maskImage:
            "radial-gradient(circle at 50% 50%, black 80%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, black 80%, transparent 100%)",
        }}
        className="h-[260px] w-[260px] object-contain mix-blend-multiply drop-shadow-[0_22px_36px_rgba(169,114,145,0.28)] select-none sm:h-[400px] sm:w-[400px] lg:h-[430px] lg:w-[430px]"
      />
    </div>
  );
}

const HERO_TITLES = [
  "Full Stack Developer & AI Enthusiast",
  "Software Developer",
  "AI & ML Engineer",
];

export default function HeroSection() {
  const width = useHydratedWidth();
  const isDesktop = width >= 900;
  const isMobile = width < 640;
  const [roleIndex, setRoleIndex] = useState(0);
  const [cursorTilt, setCursorTilt] = useState({ x: 0, y: 0, hover: false });

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_TITLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    if (typeof document === "undefined") return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="top"
      className="relative w-full overflow-hidden pt-10 pb-14 md:pt-14 md:pb-20"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setCursorTilt((prev) => ({ ...prev, x: nx * 14, y: ny * -10 }));
      }}
      onMouseLeave={() => setCursorTilt({ x: 0, y: 0, hover: false })}
    >
      {/* Soft ambient rose glow behind right stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,183,194,0.42)_0%,rgba(253,241,244,0)_72%)] blur-2xl"
      />

      <View
        style={[
          styles.container,
          { flexDirection: isDesktop ? "row" : "column" },
        ]}
      >
        {/* Left Column — Exact Model 3 Layout */}
        <View style={[styles.leftCol, { width: isDesktop ? "48%" : "100%" }]}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <View style={styles.leftStack}>
              {/* Portfolio Pill Badge */}
              <View style={styles.portfolioBadge}>
                <Text style={styles.portfolioBadgeText}>Portfolio</Text>
              </View>

              {/* Bold Display Name */}
              <Text
                style={[
                  styles.fullName,
                  {
                    fontSize: isMobile ? 36 : isDesktop ? 50 : 42,
                    lineHeight: isMobile ? 42 : isDesktop ? 56 : 48,
                  },
                ]}
              >
                {PROFILE.name}
              </Text>

              {/* Animated Rotating Role Subtitle */}
              <div className="min-h-[28px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={HERO_TITLES[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Text style={styles.roleSubtitle}>
                      {HERO_TITLES[roleIndex]}
                    </Text>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Description */}
              <Text style={styles.tagline}>
                Building scalable web applications and intelligent AI solutions
                with modern tech. Crafting clean, functional code and delightful
                digital experiences.
              </Text>

              {/* CTA Buttons */}
              <View style={styles.ctaRow}>
                <Pressable
                  onPress={() => scrollTo("projects")}
                  style={styles.primaryBtn}
                  accessibilityRole="button"
                >
                  <Text style={styles.primaryBtnText}>View Projects</Text>
                  <ArrowRight size={15} color="#ffffff" />
                </Pressable>

                <Pressable
                  onPress={() => scrollTo("contact")}
                  style={styles.secondaryBtn}
                  accessibilityRole="button"
                >
                  <Text style={styles.secondaryBtnText}>Contact Me</Text>
                </Pressable>
              </View>

              {/* Circular Social Icons */}
              <View style={styles.socialRow}>
                <Pressable
                  onPress={() => Linking.openURL(PROFILE.github)}
                  style={styles.socialBtn}
                  accessibilityLabel="GitHub"
                >
                  <GithubIcon size={17} color={COLORS.textPrimary} />
                </Pressable>
                <Pressable
                  onPress={() => Linking.openURL(PROFILE.linkedin)}
                  style={styles.socialBtn}
                  accessibilityLabel="LinkedIn"
                >
                  <LinkedinIcon size={17} color={COLORS.textPrimary} />
                </Pressable>
                <Pressable
                  onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}
                  style={styles.socialBtn}
                  accessibilityLabel="Email"
                >
                  <Mail size={17} color={COLORS.textPrimary} />
                </Pressable>
              </View>
            </View>
          </motion.div>
        </View>

        {/* Right Column — Exact Model 3 3D Illustration with Fair Skin Tone */}
        <View
          style={[
            styles.rightCol,
            { width: isDesktop ? "50%" : "100%" },
          ]}
        >
          <motion.div
            className="relative flex w-full max-w-[470px] items-center justify-center [perspective:1100px]"
            onMouseEnter={() =>
              setCursorTilt((prev) => ({ ...prev, hover: true }))
            }
            onMouseLeave={() =>
              setCursorTilt((prev) => ({ ...prev, hover: false }))
            }
            animate={{
              rotateY: cursorTilt.x,
              rotateX: cursorTilt.y,
              scale: cursorTilt.hover ? 1.03 : 1,
              y: [0, -6, 0],
            }}
            transition={{
              rotateY: { type: "spring", stiffness: 160, damping: 18 },
              rotateX: { type: "spring", stiffness: 160, damping: 18 },
              y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <div className="rounded-[42px] bg-gradient-to-br from-[#fff5f7] via-[#e8c3ba] to-[#cfa197] p-[4px] shadow-[0_10px_0_-2px_#cfa197,0_26px_55px_rgba(214,173,161,0.48),0_0_38px_rgba(244,182,194,0.35)]">
              <div className="rounded-[38px] border-2 border-white/85 bg-[#fdf1f4] p-2.5 shadow-[inset_0_4px_14px_rgba(214,173,161,0.28)]">
                <FairSkinHeroImage />
              </div>
            </div>
          </motion.div>
        </View>
      </View>
    </div>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: 1200,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "space-between",
    gap: 28,
    zIndex: 2,
  },
  leftCol: {
    justifyContent: "center",
  },
  leftStack: {
    gap: 12,
    alignItems: "flex-start",
  },
  portfolioBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.35)",
    backgroundColor: "rgba(248, 221, 229, 0.85)",
  },
  portfolioBadgeText: {
    color: "#7a4463",
    fontSize: 12.5,
    fontWeight: "700",
  },
  fullName: {
    color: COLORS.textPrimary,
    fontWeight: "800",
    letterSpacing: -0.6,
  },
  roleSubtitle: {
    color: "#8c5a76",
    fontSize: 19,
    fontWeight: "600",
  },
  tagline: {
    color: COLORS.textSecondary,
    fontSize: 14.5,
    lineHeight: 22,
    maxWidth: 460,
    marginBottom: 4,
  },
  ctaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#a97291",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
    borderBottomWidth: 3,
    borderBottomColor: "#875371",
  },
  primaryBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  secondaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.35)",
    borderBottomWidth: 3,
    borderBottomColor: "rgba(169, 114, 145, 0.42)",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
  },
  secondaryBtnText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: "700",
  },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 4,
  },
  socialBtn: {
    width: 42,
    height: 42,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.25)",
    borderBottomWidth: 2,
    borderBottomColor: "rgba(169, 114, 145, 0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  rightCol: {
    alignItems: "center",
    justifyContent: "center",
  },
});
