"use client";

import { useState } from "react";
import type { InstallationItem } from "@/data/site-content";
import { CopyCommand } from "@/components/ui/copy-command";

type InstallAccordionProps = {
  items: InstallationItem[];
};

export function InstallAccordion({ items }: InstallAccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  return (
    <div className="grid gap-4">
      {items.map((item) => {
        const isOpen = item.id === openId;
        const panelId = `${item.id}-panel`;

        return (
          <div
            key={item.id}
            className="rounded-[1.5rem] border border-blueprint-line bg-white/[0.04] transition-colors duration-300"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? "" : item.id)}
            >
              <span className="font-mono text-base uppercase tracking-[0.08em] text-blueprint-text">
                {item.name}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-blueprint-circuit">
                {isOpen ? "Tutup" : "Buka"}
              </span>
            </button>

            <div
              id={panelId}
              className={`${isOpen ? "grid" : "hidden"} gap-4 border-t border-blueprint-line px-5 py-5`}
            >
              {item.commands.map((command) => (
                <div
                  key={command}
                  className="flex flex-col gap-3 rounded-2xl border border-blueprint-line bg-blueprint-bg/50 p-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <code className="overflow-x-auto font-mono text-sm leading-7 text-blueprint-sparkSoft">
                    {command}
                  </code>
                  <CopyCommand command={command} compact />
                </div>
              ))}
              {item.note ? (
                <p className="text-sm leading-7 text-blueprint-muted">{item.note}</p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
