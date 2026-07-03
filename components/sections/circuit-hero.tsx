export function CircuitHero() {
  return (
    <div className="spark-panel spark-circuit-box">
      <span className="spark-panel-bl" />
      <span className="spark-panel-br" />
      <svg
        viewBox="0 0 360 300"
        width="100%"
        height="auto"
        role="img"
        aria-label="Diagram alur SPARK: Scan, Prompt, AI, Routing, Knowledge"
      >
        <defs>
          <linearGradient id="trace" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6fe3d6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#6fe3d6" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        <path
          d="M40 60 L320 60 M40 150 L320 150 M40 240 L320 240 M60 60 L60 240 M180 60 L180 150 M300 150 L300 240"
          stroke="#1c2c4a"
          strokeWidth="1.5"
          fill="none"
        />
        <path id="pulse-path" d="M40 60 L320 60" stroke="url(#trace)" strokeWidth="2" fill="none" />

        <g>
          <circle cx="60" cy="60" r="7" fill="#ff9142">
            <animate attributeName="opacity" values="1;.35;1" dur="4s" begin="0s" repeatCount="indefinite" />
          </circle>
          <text x="60" y="40" textAnchor="middle" className="spark-node-label">
            SCAN
          </text>
          <text x="60" y="26" textAnchor="middle" className="spark-node-sub">
            01
          </text>
        </g>
        <g>
          <circle cx="180" cy="60" r="7" fill="#ff9142">
            <animate attributeName="opacity" values=".35;1;.35" dur="4s" begin="0.6s" repeatCount="indefinite" />
          </circle>
          <text x="180" y="40" textAnchor="middle" className="spark-node-label">
            PROMPT
          </text>
          <text x="180" y="26" textAnchor="middle" className="spark-node-sub">
            02
          </text>
        </g>
        <g>
          <circle cx="300" cy="60" r="7" fill="#ff9142">
            <animate attributeName="opacity" values=".35;1;.35" dur="4s" begin="1.2s" repeatCount="indefinite" />
          </circle>
          <text x="300" y="40" textAnchor="middle" className="spark-node-label">
            AI
          </text>
          <text x="300" y="26" textAnchor="middle" className="spark-node-sub">
            03
          </text>
        </g>
        <g>
          <circle cx="300" cy="150" r="7" fill="#ff9142">
            <animate attributeName="opacity" values=".35;1;.35" dur="4s" begin="1.8s" repeatCount="indefinite" />
          </circle>
          <text x="300" y="175" textAnchor="middle" className="spark-node-label">
            ROUTING
          </text>
          <text x="300" y="130" textAnchor="middle" className="spark-node-sub">
            04
          </text>
        </g>
        <g>
          <circle cx="180" cy="150" r="7" fill="#ff9142">
            <animate attributeName="opacity" values=".35;1;.35" dur="4s" begin="2.4s" repeatCount="indefinite" />
          </circle>
          <text x="180" y="175" textAnchor="middle" className="spark-node-label">
            KNOWLEDGE
          </text>
          <text x="180" y="130" textAnchor="middle" className="spark-node-sub">
            05
          </text>
        </g>

        <circle r="4.5" fill="#ffc978">
          <animateMotion
            dur="4s"
            repeatCount="indefinite"
            path="M60 60 L180 60 L300 60 L300 150 L180 150"
          />
          <animate attributeName="opacity" values="0;1;1;1;1;0" dur="4s" repeatCount="indefinite" />
        </circle>

        <text x="60" y="270" className="spark-node-sub spark-node-sub-muted">
          skills yang
        </text>
        <text x="60" y="282" className="spark-node-sub spark-node-sub-muted">
          composable
        </text>
        <text x="300" y="270" textAnchor="end" className="spark-node-sub spark-node-sub-muted">
          subagent-driven
        </text>
        <text x="300" y="282" textAnchor="end" className="spark-node-sub spark-node-sub-muted">
          development
        </text>
      </svg>
    </div>
  );
}
