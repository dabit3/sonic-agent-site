export const docs = "https://lightning-agent.nousresearch.com/docs/";
export const repo = "https://github.com/dabit3/sonic-agent";

export type TerminalItem = {
  label: string;
  command: string;
  detail?: string;
};

export const speedRows = [
  ["~35% faster startup", "so heavy model catalogs load lazily, off the import path"],
  ["Pre-warmed connections", "so DNS, TCP and TLS are done before your first request"],
  ["Leaner prompts", "so the speed profile strips per-turn extras that inflate every request"],
  ["Streaming-first decode", "so answers arrive capped, cached, and immediately"],
] as const;

export const featureCards = [
  ["TERMINAL", "A real terminal interface", "Multiline editing, slash-command autocomplete, history, interrupt-and-redirect, streaming tool output.", "$ sonic"],
  ["GATEWAY", "Lives where you do", "Telegram, Discord, Slack, WhatsApp, Signal and CLI from one gateway process.", "$ sonic gateway start"],
  ["SKILLS", "A closed learning loop", "Agent-curated memory, autonomous skill creation, FTS5 session search for cross-session recall.", "$ sonic tools"],
] as const;

export const builtOnPeople = [
  ["Hermes Agent", "UPSTREAM, BY NOUS RESEARCH", "The agent framework Sonic forks: terminal, skills, memory, gateway and cron. Upstream docs and guides still apply — link out rather than duplicating them.", "https://github.com/NousResearch/hermes-agent", "H"],
  ["Sonic Agent", "THIS FORK, MIT LICENSED", "Everything retuned for minimum latency: lazy imports, pre-warmed TLS, leaner prompts, streaming-first decode, and a speed profile on by default.", repo, "S"],
] as const;

export const footerGroups = [
  ["Product", ["Features", "Speed profile", "Tools", "Skills", "Gateway", "Cron"]],
  ["Developers", ["Docs", "Quickstart", "CLI reference", "Configuration", "Architecture", "Contributing"]],
  ["Project", ["GitHub", "Issues", "Releases", "License", "Upstream (Hermes Agent)", "Nous Research"]],
  ["Community", ["Discord", "Skills Hub", "X", "GitHub"]],
] as const;

export const footerPaths: Record<string, string> = {
  Features: `${docs}user-guide/features/`,
  "Speed profile": `${repo}#built-for-speed-from-first-principles`,
  Tools: `${docs}user-guide/features/tools`,
  Skills: `${docs}user-guide/features/skills`,
  Gateway: `${docs}user-guide/messaging`,
  Cron: `${docs}user-guide/features/cron`,
  Docs: docs,
  Quickstart: `${docs}getting-started/quickstart`,
  "CLI reference": `${docs}user-guide/cli`,
  Configuration: `${docs}user-guide/configuration`,
  Architecture: `${docs}developer-guide/architecture`,
  Contributing: `${docs}developer-guide/contributing`,
  GitHub: repo,
  Issues: `${repo}/issues`,
  Releases: `${repo}/releases`,
  License: `${repo}/blob/main/LICENSE`,
  "Upstream (Hermes Agent)": "https://github.com/NousResearch/hermes-agent",
  "Nous Research": "https://nousresearch.com",
  Discord: "https://discord.gg/NousResearch",
  "Skills Hub": "https://agentskills.io",
  X: "https://x.com/dabit3",
};
