import { navLinks, repoUrl } from "@/data/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-4 z-30">
      <div className="flex items-center justify-between gap-6 rounded-full border border-blueprint-line bg-blueprint-panel/90 px-5 py-4 backdrop-blur">
        <a href="#atas" className="flex items-center gap-3">
          <span className="font-mono text-lg uppercase tracking-[0.32em] text-blueprint-text">SPARK</span>
          <span className="h-2.5 w-2.5 rounded-full bg-blueprint-spark animate-pulseDot" />
        </a>

        <nav className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.24em] text-blueprint-muted transition-colors hover:text-blueprint-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-blueprint-spark/40 bg-blueprint-spark/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] text-blueprint-sparkSoft transition-colors hover:bg-blueprint-spark/20"
        >
          GitHub ↗
        </a>
      </div>
    </header>
  );
}
