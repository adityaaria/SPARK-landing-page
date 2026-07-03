type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <p className="font-mono text-xs uppercase tracking-[0.32em] text-blueprint-circuit">
        {eyebrow}
      </p>
      <h2 className="font-mono text-3xl uppercase tracking-[0.08em] text-blueprint-text sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-8 text-blueprint-muted sm:text-lg">{description}</p>
    </div>
  );
}
