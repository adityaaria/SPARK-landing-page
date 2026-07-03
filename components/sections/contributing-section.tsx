import { SectionFrame } from "@/components/ui/section-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { contributingPoints } from "@/data/site-content";

export function ContributingSection() {
  return (
    <SectionFrame>
      <SectionHeading
        eyebrow="CONTRIBUTING & UPDATE"
        title="Perubahan diterima jika tetap lintas harness"
        description="SPARK menjaga konsistensi perilaku agent di banyak lingkungan. Karena itu, kontribusi dan update-nya juga harus mengikuti disiplin yang sama."
      />

      <div className="mt-8 grid gap-4">
        {contributingPoints.map((point, index) => (
          <div
            key={point}
            className="grid gap-4 rounded-[1.5rem] border border-blueprint-line bg-white/[0.04] p-5 md:grid-cols-[auto_1fr] md:items-start"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blueprint-circuit/40 bg-blueprint-circuit/10 font-mono text-sm text-blueprint-circuit">
              0{index + 1}
            </span>
            <p className="text-sm leading-7 text-blueprint-muted">{point}</p>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
