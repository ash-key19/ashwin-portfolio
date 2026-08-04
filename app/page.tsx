import { GlassHero } from "@/components/glass-hero";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection, ContactSection } from "@/components/projects-contact-sections";

export default function Home() {
  return (
    <>
      <GlassHero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}