import EyebrowChip from "./EyebrowChip";
import { docs, featureCards } from "./content";

export default function FeatureCards() {
  return (
    <section id="features" className="bg-[#141414] py-32 text-[#fffdf4]">
      <div className="container">
        <div className="max-w-3xl">
          <EyebrowChip>Built for speed</EyebrowChip>
          <h2 className="mt-8 font-sans text-5xl font-bold leading-[1.05] tracking-[-.04em] sm:text-6xl">
            Everything a real agent needs<br /><span className="text-[#a9a9ac]">(minus the waiting)</span>
          </h2>
          <p className="mt-8 text-lg leading-7 text-[#a9a9ac]">
            Sonic keeps the full agent toolkit — 40+ tools, skills, memory, subagents, cron — and runs it wherever you want, from a $5 VPS to a GPU cluster.
          </p>
        </div>
        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {featureCards.map(([label, title, description, command]) => (
            <article key={label} className="flex min-h-[300px] flex-col rounded-lg border border-white/10 bg-[#1d1a18] p-6">
              <EyebrowChip>{label}</EyebrowChip>
              <h3 className="mt-8 text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#a9a9ac]">{description}</p>
              <div className="mono mt-auto flex justify-between border-t border-white/10 pt-5 text-xs text-[#f3b01c]"><span>{command}</span><span>→</span></div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {["Telegram", "Discord", "Slack", "WhatsApp", "Signal"].map((platform) => (
            <div key={platform} className="flex items-center gap-2 rounded-md bg-[#f6f3e5] px-4 py-3 text-sm text-ink">
              <span className="mono grid size-5 place-items-center rounded bg-[#2e1f1f] text-xs text-white">{platform[0]}</span>{platform}
            </div>
          ))}
        </div>
        <div className="mt-14 text-center"><a className="pill pill-light" href={docs}>Browse the docs →</a></div>
      </div>
    </section>
  );
}
