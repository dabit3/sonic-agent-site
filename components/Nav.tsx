import { docs, repo } from "./content";

export default function Nav() {
  return (
    <nav className="container flex items-center justify-between py-6">
      <a href="#" className="display text-2xl lowercase">sonic</a>
      <div className="hidden gap-7 text-sm md:flex">
        <a href="#features">Features</a>
        <a href="#speed">Speed</a>
        <a href="#install">Install</a>
        <a href={docs}>Docs</a>
        <a href={repo}>GitHub</a>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden rounded-full border border-white/25 px-3 py-2 text-xs sm:inline">MIT · open source</span>
        <a href={repo} aria-label="Sonic Agent on GitHub" className="grid size-9 place-items-center rounded-full border border-white/30 font-bold">⌂</a>
      </div>
    </nav>
  );
}
