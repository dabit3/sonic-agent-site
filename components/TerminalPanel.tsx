"use client";

import { useState } from "react";
import type { TerminalItem } from "./content";

function CopyGlyph() {
  return <span aria-hidden="true">⧉</span>;
}

export default function TerminalPanel({ items, glyphs = false }: { items: TerminalItem[]; glyphs?: boolean }) {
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

  return (
    <div className="rounded-2xl border border-white/10 bg-[#2b201f] p-4 shadow-[0_20px_60px_rgba(0,0,0,.35)] sm:p-5">
      {prompt && (
        <div>
          <div className="mono mb-3 text-[11px] tracking-[.18em] text-[#a9a9ac]">{prompt.label}</div>
          <button
            onClick={() => copy(prompt.command)}
            className="flex w-full items-center gap-3 rounded-full border border-white/10 bg-[#4a423e] px-5 py-3.5 text-left hover:border-white/30"
          >
            {glyphs && (
              <span className="flex shrink-0 -space-x-1.5" aria-hidden="true">
                <span className="grid size-6 place-items-center rounded-full bg-[#141414] text-[10px]">◆</span>
                <span className="grid size-6 place-items-center rounded-full bg-[#141414] text-[10px]">●</span>
                <span className="grid size-6 place-items-center rounded-full bg-[#141414] text-[10px]">✳</span>
              </span>
            )}
            <span className={`terminal-command flex-1 text-sm text-[#f3ecdb] ${glyphs ? "" : "mono text-[13px]"}`}>{glyphs ? prompt.command : <><span className="mr-2">&gt;</span>{prompt.command}</>}</span>
            <span className="shrink-0 text-sm text-[#d7d7d7]">{done === prompt.command ? "copied" : <CopyGlyph />}</span>
          </button>
          {prompt.detail && <p className="mt-3 text-xs text-[#a9a9ac]">{prompt.detail}</p>}
        </div>
      )}
      <div className={`grid gap-3 md:grid-cols-2 ${prompt ? "mt-4" : ""}`}>
        {commands.map((item) => (
          <div className="rounded-lg bg-[#221817] p-4" key={item.label}>
            <div className="mono mb-3 text-[11px] tracking-[.18em] text-[#a9a9ac]">{item.label}</div>
            <button
              onClick={() => copy(item.command)}
              className="flex min-h-12 w-full items-center gap-3 rounded-md border border-white/10 bg-[#1a0f0f] px-4 py-3 text-left hover:border-white/30"
            >
              <span className="mono text-sm text-[#f3ecdb]">&gt;</span>
              <span className="terminal-command mono flex-1 text-[13px] leading-6 text-[#f3ecdb]">{item.command}</span>
              <span className="shrink-0 text-sm text-[#a9a9ac]">{done === item.command ? "copied" : <CopyGlyph />}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
