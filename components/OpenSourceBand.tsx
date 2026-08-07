import EyebrowChip from "./EyebrowChip";

export default function OpenSourceBand() {
  return (
    <section className="bg-[#73312b] py-12 text-[#fffdf4]">
      <div className="container text-center">
        <EyebrowChip>Open source</EyebrowChip>
        <div className="mt-7 flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-full bg-[#f6eedb] px-6 py-4 text-sm font-bold text-ink">
            <span>MIT LICENSED</span><i>·</i><span>40+ TOOLS</span><i>·</i><span>7 TERMINAL BACKENDS</span><i>·</i><span>200+ MODELS</span><i>·</i><span>MCP READY</span>
            <span className="rounded-full bg-ink px-3 py-1 text-[10px] text-white">NO LOCK-IN</span>
          </div>
        </div>
      </div>
    </section>
  );
}
