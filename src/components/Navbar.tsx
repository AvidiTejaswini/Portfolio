"use client";

import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Download, Menu, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { COLORS } from "@/theme/rnTheme";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");

  const scrollToSection = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
    if (typeof document === "undefined") return;
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <View style={styles.wrapper} accessibilityRole="header">
      <View style={styles.bar}>
        {/* Left AT Monogram Logo */}
        <Pressable
          onPress={() => scrollToSection("#top")}
          style={styles.brand}
          accessibilityRole="button"
        >
          <Text style={styles.brandText}>AT</Text>
          <Sparkles size={15} color={COLORS.purple} />
        </Pressable>

        {/* Centered Floating Pill Nav (Desktop & Mobile Desktop-Site >= 900px) */}
        <div className="hidden min-[900px]:flex">
          <View style={styles.pillNav}>
            {NAV_LINKS.map((item) => {
              const active = activeHref === item.href;
              return (
                <Pressable
                  key={item.href}
                  onPress={() => scrollToSection(item.href)}
                  style={[styles.navLink, active && styles.navLinkActive]}
                >
                  <Text
                    style={[
                      styles.navLinkText,
                      active && styles.navLinkTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </div>

        {/* Right Download CV CTA (Desktop) & Mobile Menu Toggle */}
        <div className="hidden min-[900px]:flex">
          <a
            href={PROFILE.resumePath}
            download="Avidi_Tejaswini_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[#a97291]/45 bg-white/85 px-4 py-2 text-xs font-bold text-[#2a1620] shadow-sm transition hover:bg-[#a97291] hover:text-white"
          >
            <span>Download CV</span>
            <Download size={14} />
          </a>
        </div>
        <div className="flex min-[900px]:hidden">
          <Pressable
            onPress={() => setMobileOpen((prev) => !prev)}
            style={styles.menuBtn}
            accessibilityLabel={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X size={20} color={COLORS.textPrimary} />
            ) : (
              <Menu size={20} color={COLORS.textPrimary} />
            )}
          </Pressable>
        </div>
      </View>

      {mobileOpen && (
        <div className="min-[900px]:hidden">
          <View style={styles.mobileDrawer}>
            {NAV_LINKS.map((item) => (
              <Pressable
                key={item.href}
                onPress={() => scrollToSection(item.href)}
                style={styles.mobileLink}
              >
                <Text style={styles.mobileLinkText}>{item.label}</Text>
              </Pressable>
            ))}
            <a
              href={PROFILE.resumePath}
              download="Avidi_Tejaswini_Resume.pdf"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#a97291] px-4 py-2.5 text-xs font-bold text-white"
            >
              <span>Download CV</span>
              <Download size={14} />
            </a>
          </View>
        </div>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "sticky" as unknown as "relative",
    top: 0,
    zIndex: 50,
    width: "100%",
    backgroundColor: "rgba(253, 241, 244, 0.88)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(169, 114, 145, 0.18)",
    backdropFilter: "blur(16px)",
  } as Record<string, unknown>,
  bar: {
    maxWidth: 1220,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  brandText: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: "900",
    fontStyle: "italic",
    letterSpacing: -1,
  },
  pillNav: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.25)",
    backgroundColor: "rgba(255, 255, 255, 0.78)",
  },
  navLink: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
  },
  navLinkActive: {
    backgroundColor: "#a97291",
  },
  navLinkText: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
    fontWeight: "600",
  },
  navLinkTextActive: {
    color: "#ffffff",
    fontWeight: "700",
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  mobileDrawer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    gap: 6,
  },
  mobileLink: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  mobileLinkText: {
    color: COLORS.textPrimary,
    fontSize: 13.5,
    fontWeight: "600",
  },
});
