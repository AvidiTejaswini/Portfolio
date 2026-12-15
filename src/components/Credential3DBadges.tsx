import React from "react";

export function TrophyHero3DSVG() {
  return (
    <svg
      width="170"
      height="170"
      viewBox="0 0 180 180"
      fill="none"
      className="drop-shadow-[0_16px_28px_rgba(169,114,145,0.38)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="trophyGold" x1="35" y1="20" x2="145" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#f4d1cc" />
          <stop offset="70%" stopColor="#eea89b" />
          <stop offset="100%" stopColor="#a97291" />
        </linearGradient>
        <linearGradient id="ribbonGrad" x1="30" y1="95" x2="150" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f7b7c2" />
          <stop offset="100%" stopColor="#a97291" />
        </linearGradient>
      </defs>

      {/* Soft Glow Ring */}
      <circle cx="90" cy="84" r="64" fill="#f6c4e0" fillOpacity="0.22" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" />

      {/* Trophy Handles */}
      <path d="M54 46 C32 46, 32 82, 58 84" stroke="url(#trophyGold)" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M126 46 C148 46, 148 82, 122 84" stroke="url(#trophyGold)" strokeWidth="7" strokeLinecap="round" fill="none" />

      {/* Trophy Cup Body */}
      <path
        d="M52 34 H128 L120 82 C117 100, 105 110, 90 110 C75 110, 63 100, 60 82 Z"
        fill="url(#trophyGold)"
        stroke="#ffffff"
        strokeWidth="2"
      />
      {/* Star Emblem on Cup */}
      <path
        d="M90 52 L94 62 L105 63 L96 70 L99 81 L90 75 L81 81 L84 70 L75 63 L86 62 Z"
        fill="#ffffff"
        fillOpacity="0.92"
      />

      {/* Stem & Pedestal Base */}
      <rect x="83" y="109" width="14" height="22" rx="4" fill="url(#trophyGold)" />
      <path d="M62 131 H118 L124 146 H56 Z" fill="url(#ribbonGrad)" stroke="#ffffff" strokeWidth="1.6" />

      {/* Sparkles */}
      <path d="M142 30 L144 36 L150 38 L144 40 L142 46 L140 40 L134 38 L140 36 Z" fill="#c9837f" />
      <path d="M36 28 L38 33 L43 34.5 L38 36 L36 41 L34 36 L29 34.5 L34 33 Z" fill="#a97291" />
    </svg>
  );
}

function getBadgeStyle(id: string) {
  switch (id) {
    case "dp-700":
      return { from: "#60a5fa", to: "#2563eb", text: "DP", shape: "seal" as const };
    case "aws-cp":
      return { from: "#fbbf24", to: "#d97706", text: "AWS", shape: "hex" as const };
    case "ml-ibm":
      return { from: "#818cf8", to: "#4f46e5", text: "IBM", shape: "hex" as const };
    case "ds-ibm":
      return { from: "#a78bfa", to: "#7c3aed", text: "DS", shape: "hex" as const };
    case "spring-boot":
      return { from: "#34d399", to: "#059669", text: "API", shape: "hex" as const };
    case "novitech-fsd":
      return { from: "#f472b6", to: "#a97291", text: "FS", shape: "seal" as const };
    case "elements-ai":
      return { from: "#f7b7c2", to: "#c9837f", text: "AI", shape: "hex" as const };
    case "top-performer":
      return { from: "#f4d1cc", to: "#c9837f", text: "★", shape: "seal" as const };
    default:
      return { from: "#eea89b", to: "#a97291", text: "80+", shape: "seal" as const };
  }
}

export function CredentialSealBadge({ id }: { id: string }) {
  const cfg = getBadgeStyle(id);
  const gradId = `badge-${id}`;

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      className="drop-shadow-[0_6px_12px_rgba(169,114,145,0.3)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={cfg.from} />
          <stop offset="100%" stopColor={cfg.to} />
        </linearGradient>
      </defs>

      {/* Outer Frosted Glass Halo */}
      <circle cx="24" cy="24" r="22" fill="#ffffff" fillOpacity="0.7" stroke="#f4d1cc" strokeWidth="1.2" />

      {cfg.shape === "hex" ? (
        <polygon
          points="24,5 40,14.5 40,33.5 24,43 8,33.5 8,14.5"
          fill={`url(#${gradId})`}
          stroke="#ffffff"
          strokeWidth="1.6"
        />
      ) : (
        <path
          d="M24 4 L28.5 7.2 L34 6.5 L36.5 11.5 L41.5 14 L40.8 19.5 L44 24 L40.8 28.5 L41.5 34 L36.5 36.5 L34 41.5 L28.5 40.8 L24 44 L19.5 40.8 L14 41.5 L11.5 36.5 L6.5 34 L7.2 28.5 L4 24 L7.2 19.5 L6.5 14 L11.5 11.5 L14 6.5 L19.5 7.2 Z"
          fill={`url(#${gradId})`}
          stroke="#ffffff"
          strokeWidth="1.5"
        />
      )}

      <text
        x="24"
        y="27.5"
        textAnchor="middle"
        fill="#ffffff"
        fontSize={cfg.text.length > 2 ? "9.5" : "12"}
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        {cfg.text}
      </text>
    </svg>
  );
}
