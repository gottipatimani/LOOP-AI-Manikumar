import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { GlassCard } from "./GlassCard";

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  accent = "aqua",
  suffix,
}: {
  label: string;
  value: string | number;
  delta?: number;
  icon: LucideIcon;
  accent?: "aqua" | "pink" | "success" | "warning";
  suffix?: string;
}) {
  const up = (delta ?? 0) >= 0;
  const accentBg =
    accent === "pink"
      ? "bg-gradient-ai"
      : accent === "success"
        ? "bg-[linear-gradient(135deg,#00E676,#18D8C4)]"
        : accent === "warning"
          ? "bg-[linear-gradient(135deg,#FFC857,#FF7A59)]"
          : "bg-gradient-aqua";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <GlassCard hover className="p-6">
        <div className="flex items-start justify-between">
          <div
            className={`h-11 w-11 rounded-2xl ${accentBg} flex items-center justify-center shadow-lg`}
          >
            <Icon className="h-5 w-5 text-[#070B14]" strokeWidth={2.4} />
          </div>
          {delta !== undefined && (
            <div
              className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                up
                  ? "bg-[#00E676]/10 text-[#00E676]"
                  : "bg-[#FF5D73]/10 text-[#FF5D73]"
              }`}
            >
              {up ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {Math.abs(delta)}%
            </div>
          )}
        </div>
        <div className="mt-6">
          <div className="text-3xl font-semibold font-display tracking-tight text-foreground">
            {value}
            {suffix && (
              <span className="text-lg text-muted-foreground ml-1">
                {suffix}
              </span>
            )}
          </div>
          <div className="mt-1 text-sm text-muted-foreground">{label}</div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
