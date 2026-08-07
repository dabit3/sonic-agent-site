import EyebrowChip from "./EyebrowChip";

const quotes = [
  "Sonic keeps the full agent toolkit — terminal, skills, memory, messaging gateway, cron — but treats every millisecond as a bug to be fixed.",
  "Speed is mostly the model: a small, fast model on a fast provider will always feel snappier than a frontier reasoning model.",
];

export default function QuoteSection() {
  return (
    <section className="bg-olive py-28 text-[#f6f3e5]">
      <div className="container text-center">
        <EyebrowChip>Philosophy</EyebrowChip>
        <blockquote className="mx-auto mt-12 max-w-5xl font-serif text-4xl italic leading-tight sm:text-6xl">“Every millisecond between pressing Enter and tokens hitting your screen is a bug.”</blockquote>
        <p className="mono mt-9 text-xs tracking-[.18em]">SONIC AGENT README</p>
        <p className="mono mt-2 text-[10px] tracking-[.13em] text-[#a9a972]">A FORK OF — HERMES AGENT / NOUS RESEARCH</p>
        <div className="mt-16 grid gap-4 text-left md:grid-cols-2">
          {quotes.map((quote) => (
            <div key={quote} className="rounded-xl bg-[#5b5b45] p-8 text-base leading-7 text-[#f3ecdb]">
              {`“${quote}”`}
              <p className="mt-7 text-sm font-bold">Sonic Agent README</p>
              <p className="mt-1 text-sm text-[#a9a972]">dabit3/sonic-agent</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
