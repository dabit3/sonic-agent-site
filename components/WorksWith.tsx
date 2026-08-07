import EyebrowChip from "./EyebrowChip";

const providers = ["OpenRouter", "Nous Portal", "OpenAI", "Anthropic", "NVIDIA NIM", "Moonshot", "MiniMax", "Hugging Face"];

export default function WorksWith() {
  return (
    <section className="bg-[#f3ecdb] py-20 text-ink">
      <div className="container text-center">
        <EyebrowChip>Works with</EyebrowChip>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 text-lg font-semibold sm:grid-cols-4 lg:grid-cols-8">
          {providers.map((provider) => <span key={provider}>{provider}</span>)}
        </div>
        <p className="mt-9 text-sm text-[#6d6d70]">
          200+ models. Switch anytime with <code className="mono rounded bg-black/5 px-1.5 py-1 text-xs text-ink">sonic model</code>. No lock-in.
        </p>
      </div>
    </section>
  );
}
