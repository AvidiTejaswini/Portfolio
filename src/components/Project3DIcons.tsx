import React from "react";

export function MushroomMandi3DBanner() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      style={{
        background: "linear-gradient(125deg, #a67591, #eab5a8)",
      }}
    >
      <svg
        width="165"
        height="130"
        viewBox="0 0 180 140"
        fill="none"
        className="drop-shadow-[0_12px_22px_rgba(63,23,43,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mCap" x1="40" y1="18" x2="140" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#f5e2e0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8d5572" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="mStem" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#fdf4f5" />
            <stop offset="100%" stopColor="#c59ca3" />
          </linearGradient>
        </defs>

        {/* Left Angled Mushroom */}
        <path d="M51 74 L46 112 H61 L59 74 Z" fill="url(#mStem)" stroke="#6e3e58" strokeOpacity="0.45" strokeWidth="1.2" />
        <ellipse cx="55" cy="74" rx="22" ry="6.5" fill="#fdf4f5" stroke="#6e3e58" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M32 74 C36 60, 48 52, 55 48 C62 52, 74 60, 78 74 C65 69, 45 69, 32 74 Z" fill="url(#mCap)" stroke="#ffffff" strokeWidth="1.4" />

        {/* Right Angled Mushroom */}
        <path d="M122 80 L110 112 H125 L131 80 Z" fill="url(#mStem)" stroke="#6e3e58" strokeOpacity="0.45" strokeWidth="1.2" />
        <ellipse cx="127" cy="80" rx="21" ry="6" fill="#fdf4f5" stroke="#6e3e58" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M105 80 C110 66, 121 59, 129 56 C135 61, 145 69, 148 81 C136 75, 117 75, 105 80 Z" fill="url(#mCap)" stroke="#ffffff" strokeWidth="1.4" />

        {/* Tall Center Hero Mushroom */}
        <path d="M81 52 L77 112 H103 L99 52 Z" fill="url(#mStem)" stroke="#6e3e58" strokeOpacity="0.45" strokeWidth="1.4" />
        {/* Underside Gills */}
        <ellipse cx="90" cy="52" rx="40" ry="11" fill="#fdf4f5" stroke="#6e3e58" strokeOpacity="0.5" strokeWidth="1.2" />
        <path d="M56 54 L81 48 M66 57 L83 50 M124 54 L99 48 M114 57 L97 50" stroke="#a97291" strokeOpacity="0.45" strokeWidth="1.1" />
        {/* Pointed Conical Cap */}
        <path d="M47 52 C55 34, 78 24, 90 16 C102 24, 125 34, 133 52 C110 43, 70 43, 47 52 Z" fill="url(#mCap)" stroke="#ffffff" strokeWidth="1.6" />

        {/* Grass Tufts at Base */}
        <path
          d="M36 114 C44 106, 48 100, 52 112 C56 102, 62 96, 66 112 C72 103, 76 101, 80 112 C88 100, 94 102, 98 112 C104 101, 110 100, 114 112 C120 102, 126 102, 130 112 C136 105, 140 107, 145 114 Z"
          fill="#6e3e58"
          fillOpacity="0.72"
        />
        <line x1="28" y1="114" x2="152" y2="114" stroke="#6e3e58" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function Project3DIllustration({ id }: { id: string }) {
  if (id === "swasthpro") {
    return (
      <svg
        width="102"
        height="102"
        viewBox="0 0 96 96"
        fill="none"
        className="drop-shadow-[0_12px_20px_rgba(169,114,145,0.4)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="swCross" x1="12" y1="8" x2="72" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f6c4e0" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#c9837f" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="swHeart" x1="40" y1="42" x2="86" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fdf4f5" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#eea89b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a97291" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* 3D Medical Cross */}
        <rect x="31" y="10" width="22" height="58" rx="6" fill="url(#swCross)" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.5" />
        <rect x="13" y="28" width="58" height="22" rx="6" fill="url(#swCross)" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.5" />
        {/* 3D Heart + Pulse */}
        <path
          d="M64 46C58.5 46 54.5 49.5 53 53C51.5 49.5 47.5 46 42 46C35 46 30 51.5 30 58.5C30 70.5 53 84 53 84C53 84 76 70.5 76 58.5C76 51.5 71 46 64 46Z"
          fill="url(#swHeart)"
          stroke="#ffffff"
          strokeOpacity="0.9"
          strokeWidth="1.5"
        />
        <path
          d="M35 61H44L48 53L53 68L57 58L61 61H70"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "hrm") {
    return (
      <svg
        width="108"
        height="100"
        viewBox="0 0 104 92"
        fill="none"
        className="drop-shadow-[0_12px_20px_rgba(169,114,145,0.4)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hrmWin" x1="8" y1="8" x2="90" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="60%" stopColor="#f5e2e0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#c59ca3" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="hrmAccent" x1="40" y1="30" x2="96" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f7b7c2" />
            <stop offset="100%" stopColor="#a97291" />
          </linearGradient>
        </defs>
        {/* Frosted Dashboard Window */}
        <rect x="8" y="10" width="76" height="54" rx="9" fill="url(#hrmWin)" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.5" />
        <circle cx="17" cy="18" r="2.2" fill="#c9837f" />
        <circle cx="24" cy="18" r="2.2" fill="#eea89b" />
        <circle cx="31" cy="18" r="2.2" fill="#a97291" />
        {/* Pie Chart */}
        <circle cx="28" cy="39" r="11" fill="#f4d1cc" stroke="#ffffff" strokeWidth="1.2" />
        <path d="M28 39L28 28A11 11 0 0 1 38 35Z" fill="#a97291" />
        {/* Bar Chart */}
        <rect x="47" y="40" width="6" height="14" rx="2" fill="url(#hrmAccent)" />
        <rect x="56" y="33" width="6" height="21" rx="2" fill="url(#hrmAccent)" />
        <rect x="65" y="28" width="6" height="26" rx="2" fill="url(#hrmAccent)" />
        {/* 3D People Avatars */}
        <circle cx="72" cy="57" r="7" fill="url(#hrmAccent)" stroke="#ffffff" strokeWidth="1.4" />
        <path d="M60 79C60 72 65 67 72 67C79 67 84 72 84 79Z" fill="url(#hrmAccent)" stroke="#ffffff" strokeWidth="1.4" />
        <circle cx="54" cy="61" r="5.5" fill="#eea89b" stroke="#ffffff" strokeWidth="1.2" />
        <path d="M44 79C44 73.5 48.5 69.5 54 69.5C59.5 69.5 64 73.5 64 79Z" fill="#eea89b" stroke="#ffffff" strokeWidth="1.2" />
      </svg>
    );
  }

  if (id === "mushroom-mandi" || id === "smartkart") {
    return (
      <svg
        width="102"
        height="100"
        viewBox="0 0 96 92"
        fill="none"
        className="drop-shadow-[0_12px_20px_rgba(169,114,145,0.4)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cartGrad" x1="16" y1="16" x2="82" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#f4d1cc" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#c9837f" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* 3D Glass Shopping Cart */}
        <path
          d="M16 20H27L35 58H72L80 30H30"
          stroke="url(#cartGrad)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="url(#cartGrad)"
          fillOpacity="0.35"
        />
        <circle cx="40" cy="70" r="6" fill="url(#cartGrad)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="67" cy="70" r="6" fill="url(#cartGrad)" stroke="#ffffff" strokeWidth="1.5" />
        {/* Sparkles */}
        <path d="M72 12L74 17L79 19L74 21L72 26L70 21L65 19L70 17Z" fill="#ffffff" />
        <path d="M84 22L85 25L88 26L85 27L84 30L83 27L80 26L83 25Z" fill="#fdf4f5" />
      </svg>
    );
  }

  if (id === "intern-skill-dzire") {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #9d6887, #eab5a8)" }}
      >
        <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-white/15 blur-xl" />
        <svg width="240" height="135" viewBox="0 0 240 135" fill="none" className="drop-shadow-[0_14px_22px_rgba(42,22,32,0.3)]" aria-hidden="true">
          <defs>
            <linearGradient id="lapBody" x1="40" y1="15" x2="200" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f4d1cc" />
            </linearGradient>
          </defs>
          {/* Laptop Screen Lid */}
          <rect x="52" y="14" width="136" height="82" rx="10" fill="url(#lapBody)" stroke="#ffffff" strokeWidth="1.8" />
          {/* Website UI inside Laptop Screen */}
          <rect x="60" y="22" width="120" height="66" rx="6" fill="#fdf1f4" />
          <rect x="60" y="22" width="120" height="12" rx="4" fill="#a97291" fillOpacity="0.85" />
          <circle cx="68" cy="28" r="2.2" fill="#ffffff" />
          <circle cx="75" cy="28" r="2.2" fill="#f7b7c2" />
          <circle cx="82" cy="28" r="2.2" fill="#eea89b" />
          <rect x="68" y="40" width="58" height="20" rx="4" fill="#c9837f" fillOpacity="0.7" />
          <rect x="132" y="40" width="40" height="20" rx="4" fill="#a97291" fillOpacity="0.45" />
          <rect x="68" y="66" width="104" height="14" rx="4" fill="#f6c4e0" fillOpacity="0.65" />
          {/* Laptop Base Keyboard Deck */}
          <path d="M32 98 H208 L218 112 C219 115, 216 118, 211 118 H29 C24 118, 21 115, 22 112 Z" fill="url(#lapBody)" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="96" y="103" width="48" height="4" rx="2" fill="#a97291" fillOpacity="0.45" />
        </svg>
      </div>
    );
  }

  if (id === "intern-google-android") {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #a97291, #f4d1cc)" }}
      >
        <div className="absolute right-4 top-2 h-24 w-24 rounded-full bg-white/20 blur-xl" />
        <svg width="240" height="130" viewBox="0 0 240 130" fill="none" className="drop-shadow-[0_14px_22px_rgba(42,22,32,0.28)]" aria-hidden="true">
          <rect x="76" y="10" width="66" height="110" rx="14" fill="rgba(255,255,255,0.9)" stroke="#ffffff" strokeWidth="2" />
          <rect x="84" y="22" width="50" height="78" rx="7" fill="#fdf1f4" />
          <rect x="91" y="30" width="36" height="18" rx="5" fill="#c9837f" fillOpacity="0.75" />
          <rect x="91" y="54" width="22" height="22" rx="5" fill="#a97291" fillOpacity="0.6" />
          <rect x="117" y="54" width="12" height="22" rx="4" fill="#eea89b" />
          <rect x="34" y="42" width="58" height="36" rx="10" fill="rgba(255,255,255,0.75)" stroke="#ffffff" strokeWidth="1.2" />
          <rect x="132" y="56" width="64" height="38" rx="10" fill="rgba(255,255,255,0.8)" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="109" cy="109" r="3.5" fill="#a97291" />
        </svg>
      </div>
    );
  }

  if (id === "intern-blue-prism") {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #a67591, #eea89b)" }}
      >
        <div className="absolute left-6 top-2 h-24 w-24 rounded-full bg-white/20 blur-xl" />
        <svg width="240" height="130" viewBox="0 0 240 130" fill="none" className="drop-shadow-[0_14px_22px_rgba(42,22,32,0.28)]" aria-hidden="true">
          <rect x="28" y="34" width="58" height="34" rx="10" fill="rgba(255,255,255,0.82)" stroke="#ffffff" strokeWidth="1.4" />
          <rect x="154" y="34" width="58" height="34" rx="10" fill="rgba(255,255,255,0.82)" stroke="#ffffff" strokeWidth="1.4" />
          <path d="M86 51H154" stroke="#ffffff" strokeWidth="3" strokeDasharray="5 5" />
          <circle cx="120" cy="64" r="32" fill="rgba(255,255,255,0.92)" stroke="#ffffff" strokeWidth="2" />
          <circle cx="120" cy="64" r="14" fill="#a97291" />
          <circle cx="120" cy="64" r="6" fill="#ffffff" />
          <circle cx="57" cy="51" r="7" fill="#c9837f" />
          <circle cx="183" cy="51" r="7" fill="#a97291" />
        </svg>
      </div>
    );
  }

  if (id === "mental-health-nlp") {
    return (
      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        fill="none"
        className="drop-shadow-[0_12px_20px_rgba(169,114,145,0.4)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nlpGrad" x1="16" y1="14" x2="80" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="50%" stopColor="#f6c4e0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a97291" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <circle cx="48" cy="46" r="27" fill="url(#nlpGrad)" stroke="#ffffff" strokeWidth="1.8" />
        <path
          d="M28 47H38L43 35L49 58L55 43L59 47H68"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="96"
      height="96"
      viewBox="0 0 96 96"
      fill="none"
      className="drop-shadow-[0_12px_20px_rgba(169,114,145,0.4)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aiOrb" x1="16" y1="14" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#f6c4e0" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#a97291" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="28" fill="url(#aiOrb)" stroke="#ffffff" strokeWidth="1.8" />
      <circle cx="48" cy="48" r="14" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="48" cy="48" r="5" fill="#ffffff" />
    </svg>
  );
}
