import type { CSSProperties } from "react";

export function CircuitHero() {
  const motionPath = "path('M 44 108 L 170 108 L 210 150 L 318 150 L 362 228 L 506 228 L 560 168 L 610 168')";
  const glowStyle: CSSProperties & {
    WebkitOffsetPath?: string;
    WebkitOffsetRotate?: string;
  } = {
    offsetPath: motionPath,
    WebkitOffsetPath: motionPath,
    offsetRotate: "0deg",
    WebkitOffsetRotate: "0deg",
  };

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-blueprint-line bg-[#09101d] p-5 shadow-glow">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-80" />
      <svg
        viewBox="0 0 640 360"
        className="relative z-10 h-auto w-full"
        aria-label="Diagram alur SPARK"
        role="img"
      >
        <defs>
          <linearGradient id="circuit-trace" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#6fe3d6" />
            <stop offset="55%" stopColor="#ffc978" />
            <stop offset="100%" stopColor="#ff9142" />
          </linearGradient>
        </defs>

        <path
          d="M 44 108 L 170 108 L 210 150 L 318 150 L 362 228 L 506 228 L 560 168 L 610 168"
          fill="none"
          stroke="url(#circuit-trace)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8 11"
        />

        <path
          d="M 44 108 L 170 108 L 210 150 L 318 150 L 362 228 L 506 228 L 560 168 L 610 168"
          fill="none"
          stroke="rgba(111, 227, 214, 0.16)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {[
          { x: 44, y: 108, label: "SCAN", color: "#ff9142" },
          { x: 170, y: 108, label: "PROMPT", color: "#6fe3d6" },
          { x: 318, y: 150, label: "AI", color: "#ffc978" },
          { x: 430, y: 228, label: "ROUTING", color: "#6fe3d6" },
          { x: 610, y: 168, label: "KNOWLEDGE", color: "#ff9142" },
        ].map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="18" fill="rgba(10,18,32,0.96)" stroke={node.color} strokeWidth="2" />
            <circle cx={node.x} cy={node.y} r="6" fill={node.color} />
            <text
              x={node.x}
              y={node.y - 28}
              textAnchor="middle"
              fill="#eaf0f6"
              fontSize="14"
              letterSpacing="3"
              className="font-mono uppercase"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      <div
        aria-hidden="true"
        className="motion-safe-trace pointer-events-none absolute top-0 h-4 w-4 rounded-full bg-blueprint-spark shadow-[0_0_24px_rgba(255,145,66,0.9)]"
        style={glowStyle}
      />

      <div className="relative z-10 mt-6 grid gap-3 border-t border-blueprint-line pt-5 text-xs text-blueprint-muted sm:grid-cols-3">
        <div>
          <p className="font-mono uppercase tracking-[0.24em] text-blueprint-circuit">Spec</p>
          <p className="mt-1 leading-6">Pertanyaan dulu, desain dulu, approval dulu.</p>
        </div>
        <div>
          <p className="font-mono uppercase tracking-[0.24em] text-blueprint-circuit">Plan</p>
          <p className="mt-1 leading-6">Task kecil, file path jelas, verifikasi eksplisit.</p>
        </div>
        <div>
          <p className="font-mono uppercase tracking-[0.24em] text-blueprint-circuit">Ship</p>
          <p className="mt-1 leading-6">Test, review, branch finish, lalu integrasi aman.</p>
        </div>
      </div>
    </div>
  );
}
