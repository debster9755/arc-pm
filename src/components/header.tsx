"use client";

import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/grc-analyzer": "GRC Scenario Analyzer",
  "/market-entry": "Market Entry Feasibility",
  "/projects": "Project Portfolio",
  "/updates": "Status Updates",
  "/consolidation": "PM Consolidation Dashboard",
};

export function Header() {
  const pathname = usePathname();
  const title =
    Object.entries(pageTitles).find(([path]) =>
      pathname.startsWith(path)
    )?.[1] || "Dashboard";

  return (
    <header className="flex h-16 items-center border-b border-border px-6">
      <h1 className="text-lg font-semibold">{title}</h1>
    </header>
  );
}
