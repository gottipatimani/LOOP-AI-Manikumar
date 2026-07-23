import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/loop/PageHeader";
import { GlassCard } from "@/components/loop/GlassCard";
import { ArrowDownRight, ArrowUpRight, Search, Sparkles } from "lucide-react";
import { THEME_BARS } from "@/data/loop-dummy";
import { motion } from "framer-motion";

export const Route = createFileRoute("/app/themes")({
  head: () => ({ meta: [{ title: "Themes — LOOP" }] }),
  component: Themes,
});

function Themes() {
  const summaries = [
    "Customers mention friction during the second onboarding step; suggested simplifying the setup wizard.",
    "Praise for improved accuracy of AI answers; users compare it favorably to legacy tools.",
    "Pricing is a common concern for teams under 10 seats; requests for a startup tier are recurring.",
    "iOS analytics tab crashes are trending sharply upward — a spike in the last 7 days.",
    "Performance improvements are noticed; several users highlight the faster dashboard load.",
    "Integrations, especially Slack, are the top requested addition across all channels.",
    "Users would like more granular notification controls per theme and per channel.",
    "Praise for the dashboard aesthetics — repeatedly compared to Linear and Notion.",
  ];
  return (
    <div>
      <PageHeader
        title="Theme Intelligence"
        subtitle="Auto-clustered from your feedback, updated in real time."
        actions={
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <input
              placeholder="Search themes"
              className="bg-transparent w-40 focus:outline-none text-foreground placeholder:text-muted-foreground"
            />
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {THEME_BARS.map((t, i) => {
          const up = t.growth >= 0;
          return (
            <motion.div
              key={t.theme}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <GlassCard hover className="p-5 h-full">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-2xl bg-gradient-aqua flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-[#070B14]" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        Theme
                      </div>
                      <div className="font-display text-base font-semibold text-foreground">
                        {t.theme}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${up ? "bg-[#00E676]/10 text-[#00E676]" : "bg-[#FF5D73]/10 text-[#FF5D73]"}`}
                  >
                    {up ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}{" "}
                    {Math.abs(t.growth)}%
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {summaries[i % summaries.length]}
                </p>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] text-muted-foreground">
                      Mentions
                    </div>
                    <div className="font-display text-xl font-semibold text-foreground">
                      {t.mentions}
                    </div>
                  </div>
                  <Sparkline />
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <GlassCard className="p-6 mt-6">
        <h3 className="font-display text-lg font-semibold text-foreground">
          Theme timeline
        </h3>
        <p className="text-xs text-muted-foreground">
          Emergence of themes over the last 90 days.
        </p>
        <div className="mt-6 space-y-3">
          {THEME_BARS.slice(0, 6).map((t, i) => (
            <div key={t.theme} className="flex items-center gap-3">
              <div className="w-40 text-xs text-foreground truncate">
                {t.theme}
              </div>
              <div className="flex-1 relative h-3 rounded-full bg-white/5">
                <div
                  className="absolute top-0 left-[10%] right-[10%] h-full rounded-full bg-gradient-aqua opacity-70"
                  style={{
                    left: `${(i * 8) % 40}%`,
                    right: `${100 - ((i * 12) % 50) - 40}%`,
                  }}
                />
              </div>
              <div className="w-16 text-right text-[10px] text-muted-foreground">
                {t.mentions} pts
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function Sparkline() {
  const bars = [10, 13, 9, 15, 12, 18, 14, 20, 17, 22, 19, 24];
  return (
    <div className="flex items-end gap-0.5 h-10">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-sm bg-gradient-to-t from-aqua/40 to-aqua"
          style={{ height: h + "px" }}
        />
      ))}
    </div>
  );
}
