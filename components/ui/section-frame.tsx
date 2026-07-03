import type { PropsWithChildren } from "react";

type SectionFrameProps = PropsWithChildren<{
  id?: string;
  className?: string;
}>;

export function SectionFrame({ children, id, className = "" }: SectionFrameProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden rounded-[2rem] border border-blueprint-line bg-blueprint-panel/80 p-6 shadow-panel backdrop-blur sm:p-8 ${className}`}
    >
      <span className="absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-blueprint-spark" />
      <span className="absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-blueprint-spark" />
      <span className="absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-blueprint-spark" />
      <span className="absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-blueprint-spark" />
      {children}
    </section>
  );
}
