import { docs, repo } from "./content";
import TerminalPanel from "./TerminalPanel";

export default function InstallCta() {
  return (
    <section id="install" className="relative overflow-hidden bg-gradient-to-b from-[#2e1f1f] to-[#473e36] py-32 text-[#fffdf4]">
      <span className="pixel left-[8%] top-20" /><span className="pixel right-[10%] top-32 rotate-90" />
      <div className="container relative z-10">
        <div className="mx-auto max-w-5xl rounded-2xl bg-[#2e1f1f] p-6 text-center sm:p-14">
          <h2 className="font-sans text-4xl font-bold leading-[1.05] tracking-[-.04em] sm:text-6xl">Install Sonic in one command</h2>
          <p className="mt-5 font-serif text-3xl italic text-[#f3ecdb]">Feel the difference on the first token.</p>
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
