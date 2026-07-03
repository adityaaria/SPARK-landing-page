import { InfoCard } from "@/components/ui/info-card";
import { SectionFrame } from "@/components/ui/section-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { howItWorksCards } from "@/data/site-content";

export function HowItWorksSection() {
  return (
    <SectionFrame id="cara-kerja">
      <SectionHeading
        eyebrow="HOW IT WORKS"
        title="Alur kerja yang memaksa agent tetap disiplin"
        description="SPARK memecah kerja agent menjadi tahapan yang dapat diperiksa satu per satu, dari spek sampai branch ditutup."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {howItWorksCards.map((card) => (
          <InfoCard
            key={card.title}
            title={card.title}
            description={card.description}
            accent={card.accent}
          />
        ))}
      </div>
    </SectionFrame>
  );
}
