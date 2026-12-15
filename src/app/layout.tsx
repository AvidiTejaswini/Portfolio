import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://aviditejaswini-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Avidi Tejaswini | Software Developer, Full Stack & AI Engineer",
  description:
    "Interactive 3D developer portfolio of Avidi Tejaswini — Software Developer at Musquare Technologies Pvt. Ltd., building full-stack applications, REST APIs, React Native & React.js interfaces, and AI/ML & LLM solutions.",
  keywords: [
    "Avidi Tejaswini",
    "Software Developer",
    "Full Stack Developer",
    "AI Engineer",
    "React Native",
    "Next.js",
    "Three.js",
    "Python",
    "Machine Learning",
    "Hyderabad",
  ],
  authors: [{ name: "Avidi Tejaswini" }],
  openGraph: {
    title: "Avidi Tejaswini | Software Developer & AI Engineer",
    description:
      "3D interactive portfolio showcasing full-stack engineering, SwasthPro, SmartKart, and AI/ML & NLP projects.",
    url: siteUrl,
    siteName: "Avidi Tejaswini Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avidi Tejaswini | Software Developer & AI Engineer",
    description:
      "Interactive 3D developer portfolio built with React Native Web, Next.js, TypeScript, and Three.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#fdf1f4] font-sans text-[#2a1620] antialiased">
        {children}
      </body>
    </html>
  );
}
