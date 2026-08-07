import { footerGroups, footerPaths } from "./content";

export default function Footer() {
  return (
    <footer className="bg-[#111] py-16 text-[#fffdf4]">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2.5fr_1fr]">
          <div><a href="#" className="display text-3xl lowercase">sonic</a><p className="mt-5 max-w-[180px] text-sm leading-6 text-[#8b8b8e]">All speed. No waiting.</p></div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerGroups.map(([title, links]) => (
              <div key={title}>
                <h3 className="mono mb-5 text-[10px] tracking-[.15em] text-[#8b8b8e]">{title.toUpperCase()}</h3>
                <ul className="space-y-3 text-sm text-[#d7d7d7]">
                  {links.map((link) => <li key={link}><a className="hover:text-[#f3b01c]" href={footerPaths[link]}>{link}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <h3 className="mono mb-5 text-[10px] tracking-[.15em] text-[#8b8b8e]">WHAT YOU GET</h3>
            <ul className="space-y-3 text-sm text-[#d7d7d7]"><li>✓ MIT Licensed</li><li>✓ Any provider</li><li>✓ Runs anywhere</li></ul>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-6 text-xs text-[#8b8b8e]">©2026 Sonic Agent · MIT · A fork of Hermes Agent by Nous Research</div>
      </div>
    </footer>
  );
}
