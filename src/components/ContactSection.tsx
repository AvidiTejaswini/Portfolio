"use client";

import React, { useState } from "react";
import {
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useHydratedWidth } from "@/lib/useHydratedWidth";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import Tilt3DCard from "@/components/Tilt3DCard";
import { PROFILE } from "@/data/portfolio";
import { COLORS, sharedStyles } from "@/theme/rnTheme";

export default function ContactSection() {
  const width = useHydratedWidth();
  const isTwoCol = width >= 720;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <View id="contact" style={sharedStyles.sectionContainer}>
      {/* Centered Header */}
      <View style={styles.centeredHeader}>
        <Text style={styles.bigTitle}>Contact</Text>
        <Text style={styles.subCaption}>Let&apos;s get in touch :)</Text>
      </View>

      {/* Compact 2x2 Grid */}
      <div className="mx-auto w-full max-w-3xl">
        <View
          style={[
            styles.grid,
            { flexDirection: isTwoCol ? "row" : "column" },
          ]}
        >
          {/* Email */}
          <div style={{ width: isTwoCol ? "48.8%" : "100%" }}>
            <Tilt3DCard className="w-full">
              <Pressable
                onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}
                style={styles.infoCard}
              >
                <View style={styles.circleIcon}>
                  <Mail size={18} color="#ffffff" />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text
                    style={[
                      styles.infoValue,
                      !isTwoCol && { fontSize: 12 },
                    ]}
                  >
                    {PROFILE.email}
                  </Text>
                </View>
                <Pressable onPress={copyEmail} style={styles.copyBtn}>
                  {copied ? (
                    <Check size={13} color={COLORS.emerald} />
                  ) : (
                    <Copy size={13} color={COLORS.textSecondary} />
                  )}
                  <Text style={styles.copyBtnText}>
                    {copied ? "Copied" : "Copy"}
                  </Text>
                </Pressable>
              </Pressable>
            </Tilt3DCard>
          </div>

          {/* Phone */}
          <div style={{ width: isTwoCol ? "48.8%" : "100%" }}>
            <Tilt3DCard className="w-full">
              <Pressable
                onPress={() => Linking.openURL(`tel:${PROFILE.phone}`)}
                style={styles.infoCard}
              >
                <View style={styles.circleIcon}>
                  <Phone size={18} color="#ffffff" />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.infoLabel}>Phone</Text>
                  <Text style={styles.infoValue}>{PROFILE.phone}</Text>
                </View>
              </Pressable>
            </Tilt3DCard>
          </div>

          {/* LinkedIn */}
          <div style={{ width: isTwoCol ? "48.8%" : "100%" }}>
            <Tilt3DCard className="w-full">
              <Pressable
                onPress={() => Linking.openURL(PROFILE.linkedin)}
                style={styles.infoCard}
              >
                <View style={styles.circleIcon}>
                  <LinkedinIcon size={18} color="#ffffff" />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.infoLabel}>LinkedIn</Text>
                  <Text style={styles.infoValue} numberOfLines={1}>
                    aviditejaswini
                  </Text>
                </View>
                <ExternalLink size={15} color={COLORS.textMuted} />
              </Pressable>
            </Tilt3DCard>
          </div>

          {/* Location */}
          <div style={{ width: isTwoCol ? "48.8%" : "100%" }}>
            <Tilt3DCard className="w-full">
              <View style={styles.infoCard}>
                <View style={styles.circleIcon}>
                  <MapPin size={18} color="#ffffff" />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.infoLabel}>Location</Text>
                  <Text style={styles.infoValue}>{PROFILE.location}</Text>
                </View>
              </View>
            </Tilt3DCard>
          </div>
        </View>
      </div>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredHeader: {
    alignItems: "center",
    marginBottom: 28,
  },
  bigTitle: {
    color: COLORS.textPrimary,
    fontSize: 36,
    fontWeight: "300",
    marginBottom: 4,
    textAlign: "center",
  },
  subCaption: {
    color: COLORS.textMuted,
    fontSize: 13.5,
    textAlign: "center",
  },
  grid: {
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(169, 114, 145, 0.22)",
    borderBottomWidth: 3,
    borderBottomColor: "rgba(169, 114, 145, 0.42)",
    backgroundColor: "#ffffff",
    padding: 12,
  },
  circleIcon: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: "#a97291",
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: {
    color: COLORS.textMuted,
    fontSize: 11.5,
    fontWeight: "600",
    marginBottom: 2,
  },
  infoValue: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: "700",
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: "#fdf1f4",
  },
  copyBtnText: {
    color: COLORS.textSecondary,
    fontSize: 11.5,
    fontWeight: "600",
  },
});
