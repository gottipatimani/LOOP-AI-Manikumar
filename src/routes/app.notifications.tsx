import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/loop/PageHeader";
import { GlassCard } from "@/components/loop/GlassCard";
import { NOTIFICATIONS } from "@/data/loop-dummy";
import { AlertTriangle, AtSign, FileText, Sparkles, User } from "lucide-react";

const ICON = {
  alert: AlertTriangle,
  report: FileText,
  mention: AtSign,
  ai: Sparkles,
  system: User,
} as const;

export const Route = createFileRoute("/app/notifications")({
  head: () => ({ meta: [{ title: "Notifications — LOOP" }] }),
  component: Page,
});

function Page() {
  return (
    <div>
      <PageHeader
        title="Notifications"
        subtitle="What's happening in your workspace."
        actions={
          <button className="text-xs text-muted-foreground hover:text-foreground">
            Mark all as read
          </button>
        }
      />
      <GlassCard className="divide-y divide-white/5">
        {NOTIFICATIONS.map((n, i) => {
          const Icon = ICON[n.type];
          const color =
            n.type === "alert"
              ? "text-[#FF5D73] bg-[#FF5D73]/10"
              : n.type === "ai"
                ? "text-pink bg-pink/10"
                : n.type === "report"
                  ? "text-aqua bg-aqua/10"
                  : "text-foreground bg-white/8";
          return (
            <div
              key={i}
              className="flex items-start gap-3 px-5 py-4 hover:bg-white/[0.02] transition"
            >
              <div
                className={`h-9 w-9 rounded-2xl flex items-center justify-center ${color}`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  {n.title}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {n.detail}
                </p>
              </div>
              <div className="text-xs text-muted-foreground">{n.time}</div>
            </div>
          );
        })}
      </GlassCard>
    </div>
  );
}
