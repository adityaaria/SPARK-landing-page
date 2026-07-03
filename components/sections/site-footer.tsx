import { footerLinks } from "@/data/site-content";

export function SiteFooter() {
  return (
    <footer className="mb-8 rounded-[2rem] border border-blueprint-line bg-blueprint-panel/80 px-6 py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-lg uppercase tracking-[0.32em] text-blueprint-text">SPARK</p>
          <p className="mt-3 text-sm leading-7 text-blueprint-muted">
            SPARK dibangun oleh Aditya Aria dan para kontributor · MIT License
          </p>
        </div>

        <nav className="flex flex-wrap gap-3">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-blueprint-line px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-blueprint-muted transition-colors hover:border-blueprint-circuit/50 hover:text-blueprint-text"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
