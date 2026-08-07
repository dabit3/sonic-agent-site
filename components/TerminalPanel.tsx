"use client";

import { useState } from "react";
import type { TerminalItem } from "./content";

export default function TerminalPanel({ items }: { items: TerminalItem[] }) {
  const [done, setDone] = useState("");
  const prompt = items[0];
  const commands = items.slice(1);

  async function copy(command: string) {
    try {
      await navigator.clipboard.writeText(command);
      setDone(command);
      setTimeout(() => setDone(""), 1400);
    } catch {
      // Clipboard access is unavailable in some browsers.
    }
  }

  function card(item: TerminalItem) {
    return (
      <div className="p-4 sm:p-5" key={item.label}>
        <div className="mono mb-3 text-[11px] tracking-[.18em] text-[#a9a9ac]">{item.label}</div>
        <button
          onClick={() => copy(item.command)}
          className="group flex min-h-14 w-full items-start gap-3 rounded-lg border border-white/10 bg-[#242020] p-4 text-left hover:border-white/30"
        >
          <span className="mono text-base text-[#f3b01c]">&gt;</span>
          <span className="terminal-command mono text-sm leading-6">{item.command}</span>
          <span className="shrink-0 text-sm text-[#a9a9ac]">{done === item.command ? "copied" : "⧉"}</span>
        </button>
        {item.detail && <p className="mono mt-3 text-xs text-[#8b8b8e]">{item.detail}</p>}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-[#171313]">
      {prompt && card(prompt)}
      <div className="grid border-t border-white/10 md:grid-cols-2 md:divide-x md:divide-white/10">
        {commands.map(card)}
      </div>
    </div>
  );
}
