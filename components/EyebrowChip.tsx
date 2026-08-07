import type { ReactNode } from "react";

export default function EyebrowChip({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}
