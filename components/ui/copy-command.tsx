"use client";

import { useState } from "react";

type CopyCommandProps = {
  command: string;
  compact?: boolean;
  className?: string;
  label?: string;
  copiedLabel?: string;
};

export function CopyCommand({
  command,
  compact = false,
  className = "",
  label = "Copy",
  copiedLabel = "Tersalin",
}: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(command);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = command;
        textarea.setAttribute("readonly", "true");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`rounded-full border border-blueprint-line bg-white/[0.04] font-mono text-xs uppercase tracking-[0.18em] text-blueprint-text transition-colors hover:bg-white/[0.12] ${
        compact ? "px-3 py-2" : "px-4 py-3"
      } ${className}`}
      aria-label={`Salin perintah: ${command}`}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
