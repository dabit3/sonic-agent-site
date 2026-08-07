import { repo, speedRows } from "./content";

export default function FastSection() {
  return (
    <section id="speed" className="bg-alabaster py-32 text-ink">
      <div className="container">
        <div className="max-w-3xl">
          <h2 className="font-sans text-5xl font-bold leading-[1.05] tracking-[-.04em] sm:text-6xl">Fast.</h2>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-[#6d6d70]">
            Latency comes from four places: process startup, request setup, prefill, and decode.<br /><br />
            Sonic attacks all four — and ships it enabled by default.
          </p>
        </div>
        <div className="mt-12 max-w-3xl">
          <div className="divide-y divide-black/10 border border-black/15 bg-[#faf4e9]">
            {speedRows.map(([title, detail]) => (
              <div key={title} className="flex items-center gap-4 px-4 py-4 text-base">
                <span className="grid size-5 shrink-0 place-items-center rounded-[4px] bg-[#8b8b80] text-[11px] text-white" aria-hidden="true">✓</span>
                <p><strong>{title}</strong> <span className="text-[#6d6d70]">{detail}</span></p>
              </div>
            ))}
          </div>
          <p className="mono mt-7 text-xs text-[#6d6d70]">Every knob is user-visible in <span className="text-ink">~/.sonic/config.yaml</span>.</p>
          <a className="pill pill-dark mt-8" href={`${repo}#built-for-speed-from-first-principles`}>See the speed profile →</a>
        </div>
      </div>
    </section>
  );
}
