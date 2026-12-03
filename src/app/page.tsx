import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectIndexSection } from "@/components/sections/ProjectIndexSection";
import { ParcoursSection } from "@/components/sections/ParcoursSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { projects } from "@/lib/projects";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <MotionProvider>
      <main className="min-h-screen bg-[#F3F1EC] text-[#1F1D1A] dark:bg-[#221f1d] dark:text-[#F3F1EC]">
        <ThemeToggle />
        <HeroSection />
        <ProjectIndexSection projects={projects} />
        <ParcoursSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </MotionProvider>
  );
}
