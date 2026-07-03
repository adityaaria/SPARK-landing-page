type WorkflowStepProps = {
  step: string;
  skill: string;
  title: string;
  description: string;
};

export function WorkflowStep({ step, skill, title, description }: WorkflowStepProps) {
  return (
    <article className="grid gap-4 rounded-[1.5rem] border border-blueprint-line bg-white/[0.04] p-5 md:grid-cols-[auto_1fr] md:items-start">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blueprint-spark/40 bg-blueprint-spark/10 font-mono text-lg text-blueprint-sparkSoft">
        {step}
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-blueprint-circuit">
          {skill}
        </p>
        <h3 className="mt-2 font-mono text-xl uppercase tracking-[0.06em] text-blueprint-text">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-blueprint-muted">{description}</p>
      </div>
    </article>
  );
}
