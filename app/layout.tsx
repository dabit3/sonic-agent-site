import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Black, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";
const display=Archivo_Black({variable:"--font-display",weight:"400",subsets:["latin"]});
const sans=Archivo({variable:"--font-sans",subsets:["latin"],weight:["300","400","500","600","700"]});
const mono=IBM_Plex_Mono({variable:"--font-mono",subsets:["latin"],weight:["400","500"]});
const serif=Newsreader({variable:"--font-serif",subsets:["latin"],style:["italic","normal"],weight:["400"]});
export const metadata:Metadata={title:"Sonic Agent — All speed. No waiting.",description:"The AI agent that feels instant. Terminal, skills, memory, messaging gateway, and cron — rebuilt around speed.",metadataBase:new URL("https://sonic-agent-site.vercel.app"),openGraph:{title:"Sonic Agent — All speed. No waiting.",description:"The AI agent that feels instant.",type:"website"},twitter:{card:"summary_large_image",title:"Sonic Agent — All speed. No waiting.",description:"The AI agent that feels instant."}};
export const viewport:Viewport={themeColor:"#2e1f1f"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable}`}><body>{children}</body></html>}
