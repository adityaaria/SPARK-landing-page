type DocLinkCardProps = {
  title: string;
  href: string;
  description: string;
};

export function DocLinkCard({ title, href, description }: DocLinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col justify-between rounded-[1.5rem] border border-blueprint-line bg-white/[0.04] p-5 transition-colors duration-300 hover:border-blueprint-circuit/60 hover:bg-white/[0.08]"
    >
      <div>
        <p className="font-mono text-lg uppercase tracking-[0.08em] text-blueprint-text">{title}</p>
        <p className="mt-3 text-sm leading-7 text-blueprint-muted">{description}</p>
      </div>
      <span className="mt-6 font-mono text-xs uppercase tracking-[0.24em] text-blueprint-sparkSoft">
        Buka referensi ↗
      </span>
    </a>
  );
}
