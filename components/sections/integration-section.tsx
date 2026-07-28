import { integrationContent } from "@/data/site-content";

function renderInlineCode(value: string) {
  return value.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code key={`${part}-${index}`}>{part.slice(1, -1)}</code>
    ) : (
      part
    ),
  );
}

function IntegrationLane({
  title,
  tag,
  steps,
  accent,
}: {
  title: string;
  tag: string;
  steps: typeof integrationContent.lanes.rudis.steps;
  accent: "rudis" | "spark";
}) {
  const titleClass = accent === "rudis" ? "text-blueprint-circuit" : "text-blueprint-sparkSoft";

  return (
    <article className="spark-panel spark-cat">
      <span className="spark-panel-bl" />
      <span className="spark-panel-br" />
      <div className="spark-cat-head">
        <h3 className={titleClass}>{title}</h3>
        <span className="spark-tag">{tag}</span>
      </div>

      <div className="spark-steps">
        {steps.map((step, index) => (
          <div className="spark-step" key={step.title}>
            <div className="spark-step-num">0{index + 1}</div>
            <div>
              <h4>{step.title}</h4>
              <p>{renderInlineCode(step.description)}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function IntegrationSection() {
  const { heading, rail, lanes, handoff, commands, note } = integrationContent;

  return (
    <section id="integration" className="spark-section">
      <div className="spark-wrap">
        <div className="spark-eyebrow">{heading.eyebrow}</div>
        <h2 className="spark-section-title">{heading.title}</h2>
        <p className="spark-section-lede">{heading.description}</p>

        <div className="spark-panel p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.14em] text-blueprint-muted">
            <span>{rail.leftLabel}</span>
            <span className="text-blueprint-sparkSoft">{rail.rightLabel}</span>
          </div>
          <ol className="grid gap-2 sm:grid-cols-6" aria-label="Integration workflow phases">
            {rail.points.map((point, index) => {
              const pointClass =
                point.accent === "rudis"
                  ? "border-blueprint-circuit/50 text-blueprint-circuit"
                  : point.accent === "spark"
                    ? "border-blueprint-spark/50 text-blueprint-sparkSoft"
                    : "border-blueprint-line text-blueprint-muted";

              return (
                <li key={point.label} className="relative flex items-center gap-2 sm:block">
                  <span className={`flex h-10 flex-1 items-center justify-center border bg-blueprint-bg/60 px-2 font-mono text-xs uppercase tracking-[0.12em] ${pointClass}`}>
                    {point.label}
                  </span>
                  {index < rail.points.length - 1 && (
                    <span className="font-mono text-xs text-blueprint-text sm:absolute sm:-right-1.5 sm:top-3.5">→</span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="spark-integration-lanes mt-5">
          <IntegrationLane {...lanes.rudis} accent="rudis" />
          <IntegrationLane {...lanes.spark} accent="spark" />
        </div>

        <div className="spark-integration-handoff mt-5 border border-blueprint-line bg-blueprint-panel/60 p-2">
          {handoff.map((item) => (
            <div
              key={item.label}
              className={`border-l-2 bg-blueprint-bg/70 px-4 py-4 ${item.accent === "rudis" ? "border-blueprint-circuit" : "border-blueprint-spark"}`}
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-blueprint-muted">{item.label}</p>
              <p className="mt-2 text-sm leading-7 text-blueprint-text">{renderInlineCode(item.value)}</p>
            </div>
          ))}
        </div>

        <div className="spark-panel mt-5 p-5 sm:p-6">
          <span className="spark-panel-bl" />
          <span className="spark-panel-br" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blueprint-circuit">Quick use</p>
          <div className="spark-integration-commands mt-4">
            {commands.map((command) => (
              <code key={command} className="spark-integration-command border border-blueprint-line bg-[#080e1a] px-4 py-3 font-mono text-sm text-blueprint-circuit">
                {command}
              </code>
            ))}
          </div>
        </div>

        <p className="mt-5 border-l-2 border-blueprint-spark px-4 py-3 text-sm leading-7 text-blueprint-muted">{note}</p>
      </div>
    </section>
  );
}
