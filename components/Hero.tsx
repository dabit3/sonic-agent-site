import Nav from "./Nav";
import RainbowSwoosh from "./RainbowSwoosh";
import TerminalPanel from "./TerminalPanel";
import { docs } from "./content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#281d1d] pb-56 text-[#fffdf4]">
      <Nav />
      <div className="hero-grid container relative z-10 grid items-center gap-10 pb-14 pt-16 lg:grid-cols-[.82fr_1.18fr] lg:gap-14 lg:pt-24">
        <div>
          <h1 className="display uppercase max-w-[680px] text-[clamp(3.4rem,7vw,7.6rem)] leading-[.88]">
            All speed<br />no waiting
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-7 text-[#e5e5e5]">
            <strong>The AI agent that feels instant.</strong> Terminal, skills, memory, messaging gateway, and cron — with every millisecond between pressing Enter and tokens hitting your screen treated as a bug to be fixed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="pill pill-outline" href={docs}>Read the docs ↗</a>
            <a className="pill pill-light" href="#install">Install Sonic ↓</a>
          </div>
        </div>
        <div className="relative z-10">
          <TerminalPanel glyphs items={[
            { label: "MAKE YOUR AGENT INSTANT", command: "Copy a prompt to get your agent set up", detail: "Works great with any model, any provider, any editor →" },
            { label: "INSTALL SONIC", command: "curl -fsSL https://raw.githubusercontent.com/dabit3/sonic-agent/main/scripts/install.sh | bash" },
            { label: "START CHATTING", command: "sonic" },
          ]} />
        </div>
      </div>
      <RainbowSwoosh />
    </section>
  );
}
