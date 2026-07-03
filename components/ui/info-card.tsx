import type { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  description: string;
  accent?: "spark" | "circuit";
  children?: ReactNode;
};

export function InfoCard({
  title,
  description,
  accent = "spark",
  children,
}: InfoCardProps) {
  const accentColor = accent === "spark" ? "bg-blueprint-spark" : "bg-blueprint-circuit";

  return (
    <article className="group relative rounded-[1.5rem] border border-blueprint-line bg-white/5 p-5 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
      <div className={`mb-4 h-1.5 w-14 rounded-full ${accentColor}`} />
      <h3 className="font-mono text-lg uppercase tracking-[0.08em] text-blueprint-text">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-blueprint-muted">{description}</p>
      {children ? <div className="mt-5">{children}</div> : null}
    </article>
  );
}
