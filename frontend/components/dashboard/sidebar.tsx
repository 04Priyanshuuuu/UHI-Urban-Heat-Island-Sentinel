"use client";

import { Flame, Menu } from "lucide-react";
import { navItems } from "@/components/dashboard/data";
import { cn } from "@/services/utils";

export function Sidebar() {
  return (
    <aside className="sentinel-panel sticky top-3 z-20 flex h-auto items-center justify-between rounded-lg px-3 py-2 lg:h-[calc(100vh-2rem)] lg:flex-col lg:px-2 lg:py-3">
      <div className="flex items-center gap-3 lg:flex-col">
        <div className="grid h-11 w-11 place-items-center rounded-lg border border-cyan-300/25 bg-cyan-300/10 shadow-glow">
          <Flame className="h-5 w-5 text-cyan-200" />
        </div>
        <nav className="hidden gap-2 lg:flex lg:flex-col">
          {navItems.map((item, index) => (
            <button
              key={item.label}
              className={cn(
                "group flex h-14 w-16 flex-col items-center justify-center gap-1 rounded-md border border-transparent text-[10px] font-semibold text-cyan-100/65 transition hover:border-cyan-300/25 hover:bg-cyan-300/10 hover:text-cyan-50",
                index === 0 &&
                  "border-cyan-300/35 bg-cyan-300/15 text-cyan-50 shadow-glow"
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        {navItems.slice(0, 4).map((item, index) => (
          <button
            key={item.label}
            aria-label={item.label}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-md border border-cyan-300/15 bg-cyan-300/5 text-cyan-100/70",
              index === 0 && "border-cyan-300/35 bg-cyan-300/15 text-cyan-50"
            )}
          >
            <item.icon className="h-4 w-4" />
          </button>
        ))}
        <button
          aria-label="Open navigation"
          className="grid h-10 w-10 place-items-center rounded-md border border-cyan-300/15 bg-cyan-300/5 text-cyan-100/70"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>
      <div className="hidden rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2 py-1 text-[10px] font-bold text-cyan-100/70 lg:block">
        24.06
      </div>
    </aside>
  );
}
