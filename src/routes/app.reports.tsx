import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/loop/PageHeader";
import { GlassCard } from "@/components/loop/GlassCard";
import { REPORTS, TREND_30D } from "@/data/loop-dummy";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import {
  Download,
  FileText,
  MoreHorizontal,
  Plus,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/app/reports")({
  head: () => ({ meta: [{ title: "Reports — LOOP" }] }),
  component: Reports,
});

function Reports() {
  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Voice of Customer, executive summaries and shareable analyses."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-foreground hover:bg-white/10 transition">
              <Download className="h-3.5 w-3.5" /> Export PDF
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-ai px-3.5 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition">
              <Plus className="h-3.5 w-3.5" /> Generate report
            </button>
          </>
        }
      />

      <GlassCard className="p-8 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-aqua/20 blur-3xl" />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-pink/15 text-pink px-2 py-0.5 text-[10px] font-medium tracking-wider">
              <Sparkles className="h-3 w-3" /> AI GENERATED
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold text-foreground">
              Voice of Customer — This week
            </h2>
            <p className="mt-1 text-sm text-muted-foreground max-w-lg">
              This week saw 1,428 pieces of feedback across 6 channels. Positive
              sentiment rose to 62%. Top themes: onboarding friction, AI
              accuracy, mobile crashes.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <div>
                <span className="text-foreground font-semibold">1,428</span>{" "}
                items
              </div>
              <div>
                <span className="text-foreground font-semibold">62%</span>{" "}
                positive
              </div>
              <div>
                <span className="text-foreground font-semibold">14</span> themes
              </div>
              <div>
                <span className="text-foreground font-semibold">94%</span> AI
                confidence
              </div>
            </div>
          </div>
          <div className="w-full md:w-72 h-24">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_30D}>
                <defs>
                  <linearGradient id="rp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1DE9FF" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#1DE9FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="volume"
                  stroke="#1DE9FF"
                  fill="url(#rp)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3 relative">
          {[
            {
              t: "Fix iOS analytics tab crash",
              d: "Highest priority — impacts 8% of MAU.",
            },
            { t: "Ship Slack integration", d: "#1 request across 30 days." },
            {
              t: "Add startup pricing tier",
              d: "Recurring theme from small teams.",
            },
          ].map((r) => (
            <div
              key={r.t}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="text-[10px] uppercase tracking-widest text-aqua">
                Recommendation
              </div>
              <div className="mt-1 text-sm font-medium text-foreground">
                {r.t}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{r.d}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Saved reports
          </h3>
          <div className="text-xs text-muted-foreground">
            {REPORTS.length} reports
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REPORTS.map((r) => (
            <GlassCard key={r.title} hover className="p-5">
              <div className="flex items-start justify-between">
                <div className="h-9 w-9 rounded-2xl bg-white/8 flex items-center justify-center">
                  <FileText className="h-4 w-4 text-aqua" />
                </div>
                <button className="rounded-lg p-1 hover:bg-white/5 text-muted-foreground">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
              <h4 className="mt-3 font-display text-base font-semibold text-foreground">
                {r.title}
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                by {r.author} · {r.date}
              </p>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-muted-foreground">
                  {r.tag}
                </span>
                <span className="text-muted-foreground">
                  {r.coverage.toLocaleString()} items
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
