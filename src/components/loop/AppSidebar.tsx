import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Inbox,
  LineChart,
  Sparkles,
  MessageSquare,
  FileText,
  Users,
  Bell,
  Settings,
  ChevronsLeft,
  Search,
  Plus,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { title: "Dashboard", url: "/app", icon: LayoutDashboard, exact: true },
  { title: "Feedback", url: "/app/feedback", icon: Inbox, badge: 128 },
  { title: "Analytics", url: "/app/analytics", icon: LineChart },
  { title: "Themes", url: "/app/themes", icon: Sparkles },
  { title: "Ask LOOP", url: "/app/ask", icon: MessageSquare, ai: true },
  { title: "Reports", url: "/app/reports", icon: FileText },
  { title: "Users", url: "/app/users", icon: Users },
] as const;
const SECONDARY = [
  { title: "Notifications", url: "/app/notifications", icon: Bell },
  { title: "Settings", url: "/app/settings", icon: Settings },
] as const;

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isActive = (url: string, exact?: boolean) =>
    exact
      ? pathname === url
      : pathname === url || pathname.startsWith(url + "/");

  return (
    <aside
      className={cn(
        "sticky top-0 h-screen flex-shrink-0 transition-[width] duration-300 hidden md:flex flex-col",
        collapsed ? "w-[76px]" : "w-[248px]",
      )}
    >
      <div className="m-3 mr-0 flex flex-1 flex-col rounded-3xl glass-strong overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <Logo showText={!collapsed} />
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground transition"
            aria-label="Toggle sidebar"
          >
            <ChevronsLeft
              className={cn(
                "h-4 w-4 transition-transform",
                collapsed && "rotate-180",
              )}
            />
          </button>
        </div>

        {!collapsed && (
          <div className="px-3 pb-3">
            <button className="w-full flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-muted-foreground hover:bg-white/10 transition">
              <Search className="h-3.5 w-3.5" />
              <span className="flex-1 text-left">Search…</span>
              <kbd className="font-mono text-[10px] bg-white/10 px-1.5 py-0.5 rounded">
                ⌘K
              </kbd>
            </button>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2 space-y-0.5">
          {NAV.map((item) => {
            const active = isActive(
              item.url,
              "exact" in item ? item.exact : false,
            );
            return (
              <Link
                key={item.url}
                to={item.url}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition relative",
                  active
                    ? "bg-white/[0.06] text-foreground"
                    : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-full bg-gradient-aqua shadow-[0_0_12px_var(--aqua)]" />
                )}
                <item.icon
                  className={cn(
                    "h-[18px] w-[18px] flex-shrink-0",
                    active && "text-aqua",
                    "ai" in item && item.ai && "text-pink",
                  )}
                  strokeWidth={active ? 2.4 : 2}
                />
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.title}</span>
                    {"badge" in item && item.badge && (
                      <span className="text-[10px] font-mono bg-white/10 text-foreground px-1.5 py-0.5 rounded-md">
                        {item.badge}
                      </span>
                    )}
                    {"ai" in item && item.ai && (
                      <span className="text-[9px] font-medium bg-pink/15 text-pink px-1.5 py-0.5 rounded-md tracking-wider">
                        AI
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-white/5 space-y-0.5">
            {!collapsed && (
              <div className="px-3 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground/70">
                Account
              </div>
            )}
            {SECONDARY.map((item) => {
              const active = isActive(item.url);
              return (
                <Link
                  key={item.url}
                  to={item.url}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                    active
                      ? "bg-white/[0.06] text-foreground"
                      : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                  )}
                >
                  <item.icon
                    className={cn("h-[18px] w-[18px]", active && "text-aqua")}
                    strokeWidth={active ? 2.4 : 2}
                  />
                  {!collapsed && <span>{item.title}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        {!collapsed && (
          <div className="p-3">
            <div className="rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(29,233,255,0.10),rgba(255,79,216,0.08))] p-4 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-aqua/20 blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <Zap className="h-3.5 w-3.5 text-aqua" />
                  Upgrade to Pro
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
                  Unlimited AI queries, advanced themes and unlimited seats.
                </p>
                <button className="mt-3 w-full rounded-lg bg-gradient-aqua px-2.5 py-1.5 text-[11px] font-semibold text-[#070B14] hover:brightness-110 transition inline-flex items-center justify-center gap-1">
                  <Plus className="h-3 w-3" /> Upgrade
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
