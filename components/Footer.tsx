import { footerGroups, footerPaths } from "./content";

export default function Footer() {
  return (
    <footer className="bg-[#221f1d] py-20 text-[#fffdf4]">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2.5fr_1fr]">
          <div><a href="#" className="display text-3xl lowercase">sonic</a><p className="mt-5 max-w-[180px] text-sm leading-6 text-[#8b8b8e]">All speed. No waiting.</p></div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerGroups.map(([title, links]) => (
              <div key={title}>
                <h3 className="mb-6 text-sm font-normal text-[#8b8b8e]">{title}</h3>
                <ul className="space-y-3 text-sm text-[#d7d7d7]">
                  {links.map((link) => <li key={link}><a className="hover:text-[#f3b01c]" href={footerPaths[link]}>{link}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <h3 className="mb-6 text-sm font-normal text-[#8b8b8e]">What you get</h3>
            <ul className="space-y-3 text-sm text-[#d7d7d7]">
              {["MIT Licensed", "Any provider", "Runs anywhere"].map((item) => (
                <li key={item} className="flex items-center gap-2"><span className="text-[#72c043]" aria-hidden="true">✓</span><strong>{item.split(" ")[0]}</strong> {item.split(" ").slice(1).join(" ")}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-24 text-sm text-[#d7d7d7]">©2026 Sonic Agent · MIT · A fork of Hermes Agent by Nous Research</div>
      </div>
    </footer>
  );
}
