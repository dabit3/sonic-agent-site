import { builtOnPeople } from "./content";
import EyebrowChip from "./EyebrowChip";

export default function BuiltOn() {
  return (
    <section className="bg-[#2a1b1b] py-32 text-[#fffdf4]">
      <div className="container text-center">
        <EyebrowChip>Built on</EyebrowChip>
        <h2 className="mx-auto mt-8 max-w-4xl font-sans text-5xl font-bold leading-[1.05] tracking-[-.04em] sm:text-6xl">
          A fork of Hermes Agent, rebuilt<br /><span className="text-[#a9a9ac]">around a single obsession: speed</span>
        </h2>
        <div className="mt-16 grid gap-12 text-left md:grid-cols-2">
          {builtOnPeople.map(([name, eyebrow, description, href, initial]) => (
            <a href={href} key={name}>
              <div className="flex items-center gap-4">
                <span className="mono grid size-16 place-items-center rounded-full border border-white/20 bg-[#473e36] text-2xl">{initial}</span>
                <div><h3 className="text-xl font-bold">{name}</h3><p className="mono mt-1 text-[10px] tracking-[.15em] text-[#a9a9ac]">{eyebrow}</p></div>
              </div>
              <p className="mt-6 max-w-md leading-7 text-[#a9a9ac]">{description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
