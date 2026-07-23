import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Inbox,
  Smile,
  Sparkles,
  Users,
  ArrowRight,
  Zap,
  TrendingUp,
  AlertTriangle,
  MessageSquare,
  FileText,
  Plus,
} from "lucide-react";
import { GlassCard } from "@/components/loop/GlassCard";
import { PageHeader } from "@/components/loop/PageHeader";
import { StatCard } from "@/components/loop/StatCard";
import { SentimentPill } from "@/components/loop/SentimentPill";
import { getDashboardData, getCurrentUser } from "@/lib/api";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard — LOOP" }] }),
  component: Dashboard,
});

function Dashboard() {
  const [dashboard, setDashboard] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function load() {
      try {
        const [dashData, userData] = await Promise.all([
          getDashboardData(),
          getCurrentUser()
        ]);
        setDashboard(dashData);
        setUser(userData.user);
      } catch {
        setDashboard(null);
      }
    }
    load();
  }, []);

  const trendData = dashboard?.trend ?? [];
  const sentimentSplit = useMemo(() => {
    if (!dashboard) return [];
    const total = dashboard.total || 1;
    return [
      { name: "Positive", value: Math.round((dashboard.positive / total) * 100), color: "#18D8C4" },
      { name: "Neutral", value: Math.round((dashboard.neutral / total) * 100), color: "#94A3B8" },
      { name: "Negative", value: Math.round((dashboard.negative / total) * 100), color: "#FF5D73" },
    ];
  }, [dashboard]);

  const themeBars = useMemo(() => {
    if (!dashboard?.feedback) return [];
    const counts = dashboard.feedback.reduce((acc: Record<string, number>, item: any) => {
      acc[item.theme] = (acc[item.theme] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([theme, mentions]) => ({ theme, mentions, growth: 4 + Number(mentions) }));
  }, [dashboard]);

  const recentFeedback = dashboard?.feedback ?? [];
  const insights = dashboard?.insights ?? [];

  if (!dashboard) {
    return <div className="text-sm text-muted-foreground">Loading dashboard data…</div>;
  }

  return (
    <div>
      <PageHeader
        title={`Good morning, ${user?.name?.split(' ')[0] || 'there'} 👋`}
        subtitle="Here's what's happening across your customer feedback today."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-foreground hover:bg-white/10 transition">
              Last 30 days
            </button>
            <Link
              to="/app/ask"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-ai px-3.5 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition"
            >
              <Sparkles className="h-3.5 w-3.5" /> Ask LOOP
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Inbox}
          label="Total feedback"
          value={String(dashboard.total)}
          delta={18}
        />
        <StatCard
          icon={Smile}
          label="Positive sentiment"
          value={String(Math.round((dashboard.positive / Math.max(dashboard.total, 1)) * 100))}
          suffix="%"
          delta={4}
          accent="success"
        />
        <StatCard
          icon={Sparkles}
          label="AI insights"
          value={String(insights.length)}
          delta={12}
          accent="pink"
        />
        <StatCard
          icon={Users}
          label="Survey feedback"
          value={String(dashboard.survey)}
          delta={-3}
          accent="warning"
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="lg:col-span-2"
        >
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Feedback volume
                </h3>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </div>
              <div className="flex gap-1 text-[10px]">
                {["Volume", "Positive", "Negative"].map((l, i) => (
                  <span
                    key={l}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md ${i === 0 ? "bg-aqua/15 text-aqua" : "text-muted-foreground"}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-aqua" : i === 1 ? "bg-[#18D8C4]" : "bg-[#FF5D73]"}`}
                    />
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={trendData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1DE9FF" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#1DE9FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.05)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="date"
                    stroke="#64748B"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    interval={4}
                  />
                  <YAxis
                    stroke="#64748B"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(12,18,32,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="volume"
                    stroke="#1DE9FF"
                    strokeWidth={2}
                    fill="url(#gv)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-6 h-full">
            <h3 className="font-display text-lg font-semibold text-foreground">
              Sentiment split
            </h3>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
            <div className="h-52 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentSplit}
                    innerRadius={55}
                    outerRadius={80}
                    dataKey="value"
                    stroke="none"
                  >
                    {sentimentSplit.map((e) => (
                      <Cell key={e.name} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(12,18,32,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5 mt-2">
              {sentimentSplit.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: s.color }}
                    />
                    {s.name}
                  </div>
                  <span className="text-foreground font-medium">
                    {s.value}%
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Top themes
              </h3>
              <p className="text-xs text-muted-foreground">
                What customers are talking about
              </p>
            </div>
            <Link
              to="/app/themes"
              className="text-xs text-aqua hover:brightness-125 inline-flex items-center gap-1"
            >
              See all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {themeBars.map((t) => {
              const max = Math.max(...themeBars.map((x) => x.mentions));
              return (
                <div key={t.theme}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-foreground">{t.theme}</span>
                    <span className="text-muted-foreground">
                      {t.mentions} mentions{" "}
                      <span
                        className={
                          t.growth >= 0 ? "text-[#00E676]" : "text-[#FF5D73]"
                        }
                      >
                        {t.growth >= 0 ? "+" : ""}
                        {t.growth}%
                      </span>
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-aqua rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(t.mentions / max) * 100}%` }}
                      transition={{ duration: 0.7 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-xl bg-gradient-ai flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-[#070B14]" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-foreground">
                AI Insights
              </h3>
              <p className="text-[10px] text-muted-foreground">
                Updated 2 minutes ago
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {insights.map((n) => (
              <div
                key={n.title}
                className="rounded-2xl border border-white/8 bg-white/[0.02] p-3"
              >
                <div className="flex items-start gap-2">
                  {n.severity === "high" ? (
                    <AlertTriangle className="h-4 w-4 text-[#FF5D73] mt-0.5" />
                  ) : n.severity === "positive" ? (
                    <TrendingUp className="h-4 w-4 text-[#00E676] mt-0.5" />
                  ) : (
                    <Zap className="h-4 w-4 text-aqua mt-0.5" />
                  )}
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {n.title}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {n.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold text-foreground">
              Recent feedback
            </h3>
            <Link
              to="/app/feedback"
              className="text-xs text-aqua hover:brightness-125 inline-flex items-center gap-1"
            >
              Inbox <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {recentFeedback.slice(0, 5).map((f) => (
              <div key={f.id} className="py-3 flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-aqua/40 to-pink/40 flex items-center justify-center text-[10px] font-semibold text-foreground shrink-0">
                  {f.customer
                    .split(" ")
                    .map((x) => x[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-medium text-foreground">
                      {f.customer}
                    </span>
                    <span className="text-muted-foreground">{f.handle}</span>
                    <span className="text-muted-foreground">· {f.channel}</span>
                  </div>
                  <p className="mt-1 text-sm text-foreground/90 line-clamp-1">
                    {f.message}
                  </p>
                </div>
                <SentimentPill sentiment={f.sentiment} />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Quick actions
          </h3>
          <div className="mt-4 space-y-2">
            {[
              { i: Plus, l: "Add feedback", to: "/app/feedback" as const },
              {
                i: MessageSquare,
                l: "Ask a question",
                to: "/app/ask" as const,
              },
              {
                i: FileText,
                l: "Generate VoC report",
                to: "/app/reports" as const,
              },
              { i: Users, l: "Invite teammates", to: "/app/users" as const },
            ].map((q) => (
              <Link
                key={q.l}
                to={q.to}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-foreground hover:bg-white/10 transition group"
              >
                <span className="flex items-center gap-2">
                  <q.i className="h-4 w-4 text-aqua" /> {q.l}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-aqua group-hover:translate-x-0.5 transition" />
              </Link>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
