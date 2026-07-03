import { InstallAccordion } from "@/components/ui/install-accordion";
import { SectionFrame } from "@/components/ui/section-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { installationItems } from "@/data/site-content";

export function InstallationSection() {
  return (
    <SectionFrame id="instalasi">
      <SectionHeading
        eyebrow="INSTALLATION"
        title="Satu metodologi, banyak harness"
        description="Perintah di bawah ini mempertahankan command asli per harness. Jika harness Anda punya marketplace sendiri, ikuti entry yang sesuai dan biarkan SPARK mengurus workflow setelah terpasang."
      />

      <div className="mt-8">
        <InstallAccordion items={installationItems} />
      </div>
    </SectionFrame>
  );
}
