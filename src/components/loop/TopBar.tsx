import { Bell, Command, Search, ChevronDown } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function TopBar() {
  return (
    <header className="sticky top-3 z-30 mx-3 mb-6">
      <div className="glass rounded-2xl px-4 py-2.5 flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
          <button className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-white/5 transition">
            <span className="h-5 w-5 rounded-md bg-gradient-aqua text-[#070B14] text-[10px] font-bold flex items-center justify-center">
              A
            </span>
            <span className="text-foreground font-medium">Acme Inc.</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex-1 max-w-xl mx-auto">
          <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 hover:bg-white/10 transition">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search feedback, themes, users…"
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              aria-label="Search"
            />
            <kbd className="hidden sm:inline-flex items-center gap-0.5 font-mono text-[10px] text-muted-foreground bg-white/10 px-1.5 py-0.5 rounded">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Link
            to="/app/notifications"
            className="relative rounded-xl p-2 text-muted-foreground hover:text-foreground hover:bg-white/5 transition"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-pink animate-pulse-glow" />
          </Link>
          <Link
            to="/app/profile"
            className="flex items-center gap-2 rounded-xl pl-2 pr-3 py-1 hover:bg-white/5 transition"
          >
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-aqua to-pink p-[1.5px]">
              <div className="h-full w-full rounded-full bg-[#0C1220] flex items-center justify-center text-[10px] font-semibold text-foreground">
                LN
              </div>
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-xs font-medium text-foreground">
                Lena Novak
              </div>
              <div className="text-[10px] text-muted-foreground">Admin</div>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
