import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/loop/PageHeader";
import { GlassCard } from "@/components/loop/GlassCard";
import { StatCard } from "@/components/loop/StatCard";
import {
  CHANNEL_SPLIT,
  SENTIMENT_SPLIT,
  THEME_BARS,
  TREND_30D,
} from "@/data/loop-dummy";
import { Activity, MessageCircle, Percent, Smile } from "lucide-react";

export const Route = createFileRoute("/app/analytics")({
  head: () => ({ meta: [{ title: "Analytics — LOOP" }] }),
  component: Analytics,
});

function Analytics() {
  const heat = Array.from({ length: 7 }).map((_, r) =>
    Array.from({ length: 24 }).map(
      (_, c) => (Math.sin(r + c / 2) * 0.5 + 0.5) * (0.4 + (c % 5) * 0.15),
    ),
  );
  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Trends, sentiment, distributions and hot moments across your feedback."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={MessageCircle}
          label="Feedback / day (avg)"
          value="418"
          delta={12}
        />
        <StatCard
          icon={Smile}
          label="CSAT"
          value="4.6"
          suffix="/5"
          delta={3}
          accent="success"
        />
        <StatCard
          icon={Percent}
          label="Response rate"
          value="72"
          suffix="%"
          delta={-2}
          accent="warning"
        />
        <StatCard
          icon={Activity}
          label="AI confidence"
          value="94"
          suffix="%"
          delta={1}
          accent="pink"
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="font-display text-lg font-semibold text-foreground mb-4">
            Sentiment trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_30D}>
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
                <Line
                  type="monotone"
                  dataKey="positive"
                  stroke="#18D8C4"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="negative"
                  stroke="#FF5D73"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="neutral"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            Channels
          </h3>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CHANNEL_SPLIT}
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  stroke="none"
                >
                  {CHANNEL_SPLIT.map((e) => (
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
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            {CHANNEL_SPLIT.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: c.color }}
                  />
                  {c.name}
                </div>
                <span className="text-foreground">{c.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="font-display text-lg font-semibold text-foreground mb-4">
            Themes by mentions
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={THEME_BARS}
                layout="vertical"
                margin={{ left: 40 }}
              >
                <CartesianGrid
                  stroke="rgba(255,255,255,0.05)"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  stroke="#64748B"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="theme"
                  stroke="#64748B"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  width={140}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(12,18,32,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="mentions" fill="#1DE9FF" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            Volume area
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_30D}>
                <defs>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF4FD8" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#FF4FD8" stopOpacity={0} />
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
                  interval={5}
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
                  stroke="#FF4FD8"
                  fill="url(#g2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Activity heatmap
          </h3>
          <div className="text-xs text-muted-foreground">
            Feedback volume by day × hour
          </div>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <div className="min-w-[600px]">
            {heat.map((row, r) => (
              <div key={r} className="flex items-center gap-1 mb-1">
                <div className="w-10 text-[10px] text-muted-foreground">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][r]}
                </div>
                {row.map((v, c) => (
                  <div
                    key={c}
                    className="h-5 w-5 rounded"
                    style={{
                      background: `rgba(29,233,255,${0.08 + v * 0.55})`,
                    }}
                    title={`${v.toFixed(2)}`}
                  />
                ))}
              </div>
            ))}
            <div className="flex items-center gap-1 pl-11 mt-1">
              {Array.from({ length: 24 }).map((_, h) => (
                <div
                  key={h}
                  className="w-5 text-center text-[9px] text-muted-foreground"
                >
                  {h % 3 === 0 ? h : ""}
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SENTIMENT_SPLIT.map((s) => (
          <GlassCard key={s.name} hover className="p-6">
            <div className="text-xs text-muted-foreground">
              {s.name} sentiment
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <div
                className="font-display text-3xl font-semibold"
                style={{ color: s.color }}
              >
                {s.value}%
              </div>
              <div className="text-xs text-muted-foreground">of total</div>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${s.value}%`, background: s.color }}
              />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
