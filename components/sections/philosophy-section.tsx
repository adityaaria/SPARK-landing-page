import { InfoCard } from "@/components/ui/info-card";
import { SectionFrame } from "@/components/ui/section-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { philosophyItems } from "@/data/site-content";

export function PhilosophySection() {
  return (
    <SectionFrame>
      <SectionHeading
        eyebrow="PHILOSOPHY"
        title="Empat prinsip yang menjaga agent tetap waras"
        description="SPARK bukan kumpulan prompt acak. Ia memaksakan prinsip engineering yang membuat perubahan lebih mudah dipercaya, lebih mudah diulang, dan lebih mudah ditinjau."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
        {philosophyItems.map((item, index) => (
          <InfoCard
            key={item.title}
            title={item.title}
            description={item.description}
            accent={index % 2 === 0 ? "spark" : "circuit"}
          />
        ))}
      </div>
    </SectionFrame>
  );
}
