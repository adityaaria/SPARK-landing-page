import { DocLinkCard } from "@/components/ui/doc-link-card";
import { SectionFrame } from "@/components/ui/section-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { docsLinks } from "@/data/site-content";

export function DocsSection() {
  return (
    <SectionFrame id="docs">
      <SectionHeading
        eyebrow="DOCS"
        title="Tautan penting untuk mempelajari struktur SPARK"
        description="Masuk dari README bila baru mengenal proyek ini, lalu turun ke docs, skills, release notes, dan evals jika Anda perlu memodifikasi atau mengaudit perilakunya."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {docsLinks.map((item) => (
          <DocLinkCard key={item.title} {...item} />
        ))}
      </div>
    </SectionFrame>
  );
}
