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
            <article key={label} className="flex min-h-[280px] flex-col rounded-xl border border-white/5 bg-[#292929] p-6">
              <EyebrowChip>{label}</EyebrowChip>
              <h3 className="mt-7 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#a9a9ac]">{description}</p>
              <div className="mono mt-auto flex items-center justify-between rounded-md bg-[#141414] px-4 py-3.5 text-sm text-[#d7d7d7]"><span>{command}</span><span aria-hidden="true">→</span></div>
            </article>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {["Telegram", "Discord", "Slack", "WhatsApp", "Signal"].map((platform) => (
            <div key={platform} className="flex items-center gap-3 rounded-lg bg-[#38383a] px-5 py-4 text-sm text-[#fffdf4]">
              <span className="mono grid size-6 place-items-center rounded bg-[#5a25b0] text-xs text-white">{platform[0]}</span>{platform}
            </div>
          ))}
        </div>
        <div className="mt-14 text-center"><a className="pill pill-light" href={docs}>Browse the docs →</a></div>
      </div>
    </section>
  );
}
