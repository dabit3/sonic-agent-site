import { docs, repo } from "./content";
import TerminalPanel from "./TerminalPanel";

export default function InstallCta() {
  return (
    <section id="install" className="relative overflow-hidden bg-[#473e36] py-28 text-[#fffdf4]">
      <span className="pixel left-[7%] top-24" />
      <span className="pixel right-[9%] top-16 rotate-90" />
      <span className="pixel pixel-alt left-[16%] top-1/2" />
      <span className="pixel pixel-alt bottom-24 right-[14%]" />
      <span className="pixel bottom-16 left-[40%] -rotate-90" />
      <div className="container relative z-10">
        <div className="mx-auto max-w-5xl rounded-lg bg-[#221f1d] px-6 py-14 text-center sm:px-14 sm:py-20">
          <h2 className="font-sans text-4xl font-bold leading-[1.05] tracking-[-.04em] sm:text-5xl">Install Sonic in one command</h2>
          <p className="mt-4 font-serif text-2xl italic text-[#f3ecdb]">Feel the difference on the first token.</p>
          <div className="mx-auto mt-12 max-w-4xl text-left">
            <TerminalPanel items={[
              { label: "INSTALL (LINUX, MACOS, WSL2)", command: "curl -fsSL https://raw.githubusercontent.com/dabit3/sonic-agent/main/scripts/install.sh | bash" },
              { label: "INSTALL (WINDOWS POWERSHELL)", command: "iex (irm https://raw.githubusercontent.com/dabit3/sonic-agent/main/scripts/install.ps1)" },
              { label: "THEN", command: "sonic" },
            ]} />
          </div>
          <div className="mt-9 flex justify-center gap-3">
            <a className="pill pill-outline" href={docs}>Read the docs ↗</a>
            <a className="pill bg-[#de5d33] text-white" href={repo}>View on GitHub ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
