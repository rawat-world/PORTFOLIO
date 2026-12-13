import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ContentSection } from "@/components/ContentSection";
import { CustomCursor } from "@/components/CustomCursor";
import { EmberParticles } from "@/components/EmberParticles";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { KineticMarquee } from "@/components/InteractivePrimitives";
import { JourneySection } from "@/components/JourneySection";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SkillsSection } from "@/components/SkillsSection";
import { SocialSection } from "@/components/SocialSection";

const PRIMARY_TICKER = [
  "WEB DEVELOPMENT",
  "ARTIFICIAL INTELLIGENCE",
  "CREATIVE TECHNOLOGY",
  "VIDEO EDITING",
  "DIGITAL PROJECTS",
  "GAMING MEDIA",
  "ETHICAL CYBERSECURITY LEARNING",
];

const SECONDARY_TICKER = [
  "RAWAT AI / LIZA AI",
  "BROKEN STAR FF ESPORTS",
  "RAWAT CARD STORE",
  "RAWAT DELIVERY",
  "MUSIC STUDIO",
  "BUILDING IDEAS INTO DIGITAL EXPERIENCES",
];

export default function HomePage() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <EmberParticles density={28} />
      <Navbar />

      <main id="main-content" className="relative">
        <HeroSection />
        <KineticMarquee items={PRIMARY_TICKER} variant="burgundy" />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <KineticMarquee items={SECONDARY_TICKER} reverse variant="vermilion" />
        <JourneySection />
        <ContentSection />
        <SocialSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
