import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BottomTabBar from "@/components/BottomTabBar";
import ScrollProgressBar from "@/components/ScrollProgressBar";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#fdf1f4] text-[#2a1620]">
      {/* Ambient Light Baby-Pink & Rose-Gold background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#f7b7c2]/40 blur-[130px]" />
        <div className="absolute right-[-10%] top-[20%] h-[440px] w-[440px] rounded-full bg-[#f6c4e0]/45 blur-[130px]" />
        <div className="absolute bottom-[-10%] left-[25%] h-[440px] w-[440px] rounded-full bg-[#f4d1cc]/50 blur-[140px]" />
      </div>

      <ScrollProgressBar />
      <Navbar />
      <main className="mx-auto max-w-[1220px] px-4">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
      <BottomTabBar />
      <BackToTop />
    </div>
  );
}
