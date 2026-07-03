import { CopyCommand } from "@/components/ui/copy-command";
import { SectionFrame } from "@/components/ui/section-frame";
import { heroContent } from "@/data/site-content";
import { CircuitHero } from "@/components/sections/circuit-hero";

export function HeroSection() {
  return (
    <SectionFrame id="atas" className="pt-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-blueprint-circuit">
            {heroContent.eyebrow}
          </p>
          <h1 className="mt-5 font-mono text-4xl uppercase tracking-[0.08em] text-blueprint-text sm:text-5xl lg:text-6xl">
            {heroContent.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blueprint-muted">
            {heroContent.description}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={heroContent.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-blueprint-spark/40 bg-blueprint-spark px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-blueprint-bg transition-transform hover:-translate-y-0.5"
            >
              {heroContent.primaryCta.label}
            </a>
            <a
              href={heroContent.secondaryCta.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-blueprint-line px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-blueprint-text transition-colors hover:bg-white/[0.08]"
            >
              {heroContent.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-blueprint-line bg-blueprint-bg/80 p-4 shadow-panel">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-blueprint-circuit">
                  Command install
                </p>
                <code className="mt-2 block overflow-x-auto font-mono text-sm text-blueprint-sparkSoft">
                  {heroContent.command}
                </code>
              </div>
              <CopyCommand command={heroContent.command} />
            </div>
          </div>
        </div>

        <CircuitHero />
      </div>
    </SectionFrame>
  );
}
