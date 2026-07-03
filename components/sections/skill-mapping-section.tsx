import { InfoCard } from "@/components/ui/info-card";
import { SectionFrame } from "@/components/ui/section-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillCategories } from "@/data/site-content";

export function SkillMappingSection() {
  return (
    <SectionFrame id="skills">
      <SectionHeading
        eyebrow="SKILL MAPPING"
        title="Skill dibagi berdasarkan fungsi, bukan branding"
        description="SPARK mengelompokkan skill agar agent tahu kapan harus mengetes, kapan harus debugging, kapan harus kolaborasi, dan kapan harus menjaga SPARK itu sendiri."
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {skillCategories.map((category, index) => (
          <InfoCard
            key={category.title}
            title={category.title}
            description={category.description}
            accent={index % 2 === 0 ? "spark" : "circuit"}
          >
            <ul className="grid gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-blueprint-line bg-blueprint-bg/60 px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-blueprint-text"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </InfoCard>
        ))}
      </div>
    </SectionFrame>
  );
}
