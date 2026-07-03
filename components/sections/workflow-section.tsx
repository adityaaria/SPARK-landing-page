import { SectionFrame } from "@/components/ui/section-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkflowStep } from "@/components/ui/workflow-step";
import { workflowSteps } from "@/data/site-content";

export function WorkflowSection() {
  return (
    <SectionFrame id="workflow">
      <SectionHeading
        eyebrow="BASIC WORKFLOW"
        title="Tujuh tahap yang memang dijalankan berurutan"
        description="Urutan ini bukan ilustrasi generik. Ini adalah skill chain nyata yang mengubah agent dari sekadar penulis kode menjadi operator engineering yang bisa diaudit."
      />

      <div className="mt-8 grid gap-4">
        {workflowSteps.map((item) => (
          <WorkflowStep key={item.step} {...item} />
        ))}
      </div>
    </SectionFrame>
  );
}
