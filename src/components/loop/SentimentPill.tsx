import { cn } from "@/lib/utils";
import type { Sentiment } from "@/data/loop-dummy";

const MAP: Record<Sentiment, { label: string; cls: string; dot: string }> = {
  positive: {
    label: "Positive",
    cls: "bg-[#18D8C4]/10 text-[#7CFFCB] border-[#18D8C4]/25",
    dot: "bg-[#18D8C4]",
  },
  neutral: {
    label: "Neutral",
    cls: "bg-white/5 text-muted-foreground border-white/10",
    dot: "bg-[#94A3B8]",
  },
  negative: {
    label: "Negative",
    cls: "bg-[#FF5D73]/10 text-[#FF9CAA] border-[#FF5D73]/25",
    dot: "bg-[#FF5D73]",
  },
};

export function SentimentPill({
  sentiment,
  className,
}: {
  sentiment: Sentiment;
  className?: string;
}) {
  const m = MAP[sentiment];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        m.cls,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", m.dot)} />
      {m.label}
    </span>
  );
}
