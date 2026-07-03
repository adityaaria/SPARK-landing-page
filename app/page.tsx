import { ContributingSection } from "@/components/sections/contributing-section";
import { DocsSection } from "@/components/sections/docs-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { InstallationSection } from "@/components/sections/installation-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { SkillMappingSection } from "@/components/sections/skill-mapping-section";
import { WorkflowSection } from "@/components/sections/workflow-section";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 lg:px-8">
      <SiteHeader />
      <HeroSection />
      <HowItWorksSection />
      <WorkflowSection />
      <SkillMappingSection />
      <InstallationSection />
      <ContributingSection />
      <PhilosophySection />
      <DocsSection />
      <SiteFooter />
    </main>
  );
}
