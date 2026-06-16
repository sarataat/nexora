"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

const items = [
  { name: "Dashboard", path: "/dashboard", emoji: "🌿" },
  { name: "Tasks", path: "/tasks", emoji: "📝" },
  { name: "Focus", path: "/focus", emoji: "⏱" },
  { name: "Analytics", path: "/analytics", emoji: "📊" },
  { name: "Notes", path: "/notes", emoji: "🧠" },
  { name: "Settings", path: "/settings", emoji: "⚙️" },
];

  return (
    <aside className="relative w-64 h-screen px-6 py-8 overflow-hidden border-r border-[#E6E2DA]/50">

      {/* 🌿 background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4F1EA] via-[#F7F4EE] to-[#EEF3EE]" />
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#A3B18A]/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-56 h-56 bg-[#C7D8C2]/20 blur-3xl rounded-full" />

      <div className="relative z-10">

        {/* BRAND */}
        <div className="mb-10">
          <h1 className="text-2xl font-semibold text-[#2F3E2E] tracking-tight">
            Nexora
          </h1>
          <p className="text-xs text-[#6B7A6B] mt-1">
            calm focus workspace
          </p>
        </div>

        {/* NAV */}
        <nav className="space-y-2">

          {items.map((item) => {
            const active = pathname === item.path;

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  active
                    ? "bg-white/60 shadow-sm"
                    : "hover:bg-white/40"
                }`}
              >

                {/* active line */}
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-[3px] bg-[#A3B18A] rounded-full shadow-[0_0_10px_rgba(163,177,138,0.5)]" />
                )}

                {/* emoji */}
                <span className="text-lg">{item.emoji}</span>

                {/* text */}
                <span
                  className={`text-sm transition ${
                    active
                      ? "text-[#2F3E2E] font-medium"
                      : "text-[#5C6B5C] group-hover:text-[#2F3E2E]"
                  }`}
                >
                  {item.name}
                </span>

              </Link>
            );
          })}

        </nav>

       

      </div>
    </aside>
  );
}