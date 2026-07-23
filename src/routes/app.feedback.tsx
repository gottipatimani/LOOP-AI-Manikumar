import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Filter, Download, Plus, Search, X } from "lucide-react";
import { GlassCard } from "@/components/loop/GlassCard";
import { PageHeader } from "@/components/loop/PageHeader";
import { SentimentPill } from "@/components/loop/SentimentPill";
import { addFeedback, getFeedbackData, updateFeedbackStatus } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/app/feedback")({
  head: () => ({ meta: [{ title: "Feedback Inbox — LOOP" }] }),
  component: FeedbackPage,
});

function FeedbackPage() {
  const [items, setItems] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [channel, setChannel] = useState<string>("all");
  const [sentiment, setSentiment] = useState<string>("all");
  const [selected, setSelected] = useState<any | null>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [draft, setDraft] = useState({ customer: "", handle: "", theme: "", channel: "app", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getFeedbackData();
        setItems(data);
      } catch {
        setItems([]);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    return items.filter(
      (f) =>
        (channel === "all" || f.channel === channel) &&
        (sentiment === "all" || f.sentiment === sentiment) &&
        (q === "" ||
          (f.message + f.customer + f.theme)
            .toLowerCase()
            .includes(q.toLowerCase())),
    );
  }, [items, q, channel, sentiment]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const created = await addFeedback(draft);
      setItems((current) => [{ id: created.id, ...draft, sentiment: created.sentiment, score: created.score, status: "new" }, ...current]);
      setDraft({ customer: "", handle: "", theme: "", channel: "app", message: "" });
      setShowComposer(false);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleActioned(id: number) {
    await updateFeedbackStatus(id);
    setItems((current) => current.map((item) => item.id === id ? { ...item, status: "actioned" } : item));
  }

  return (
    <div>
      <PageHeader
        title="Feedback Inbox"
        subtitle="Every signal, unified. Search, filter, triage."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-foreground hover:bg-white/10 transition">
              <Download className="h-3.5 w-3.5" /> CSV
            </button>
            <button onClick={() => setShowComposer((value) => !value)} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-aqua px-3.5 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition">
              <Plus className="h-3.5 w-3.5" /> Add feedback
            </button>
          </>
        }
      />

      {showComposer ? (
        <GlassCard className="mb-4 p-4">
          <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-2">
            <input value={draft.customer} onChange={(event) => setDraft((current) => ({ ...current, customer: event.target.value }))} placeholder="Customer" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
            <input value={draft.handle} onChange={(event) => setDraft((current) => ({ ...current, handle: event.target.value }))} placeholder="Handle" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
            <input value={draft.theme} onChange={(event) => setDraft((current) => ({ ...current, theme: event.target.value }))} placeholder="Theme" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
            <select value={draft.channel} onChange={(event) => setDraft((current) => ({ ...current, channel: event.target.value }))} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground">
              <option value="app">App</option>
              <option value="email">Email</option>
              <option value="twitter">Twitter</option>
              <option value="review">Review</option>
              <option value="chat">Chat</option>
              <option value="survey">Survey</option>
            </select>
            <textarea value={draft.message} onChange={(event) => setDraft((current) => ({ ...current, message: event.target.value }))} placeholder="Share the feedback" className="md:col-span-2 min-h-24 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
            <div className="md:col-span-2 flex justify-end gap-2">
              <button type="button" onClick={() => setShowComposer(false)} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs">Cancel</button>
              <button type="submit" disabled={submitting} className="rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14]">{submitting ? "Saving…" : "Save feedback"}</button>
            </div>
          </form>
        </GlassCard>
      ) : null}

      <GlassCard className="p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 flex-1">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search customers, themes, messages…"
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <Filters
            channel={channel}
            sentiment={sentiment}
            onChannel={setChannel}
            onSentiment={setSentiment}
          />
        </div>

        <div className="mt-4 overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-widest text-muted-foreground">
                <th className="px-3 py-2 font-medium">
                  <input
                    type="checkbox"
                    className="rounded bg-white/5 border-white/10"
                  />
                </th>
                <th className="px-3 py-2 font-medium">Customer</th>
                <th className="px-3 py-2 font-medium">Message</th>
                <th className="px-3 py-2 font-medium">Theme</th>
                <th className="px-3 py-2 font-medium">Channel</th>
                <th className="px-3 py-2 font-medium">Sentiment</th>
                <th className="px-3 py-2 font-medium">Score</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 20).map((f) => (
                <tr
                  key={f.id}
                  onClick={() => setSelected(f)}
                  className="border-t border-white/5 hover:bg-white/[0.03] cursor-pointer transition"
                >
                  <td className="px-3 py-3">
                    <input
                      type="checkbox"
                      className="rounded bg-white/5 border-white/10"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-gradient-to-br from-aqua/40 to-pink/40 flex items-center justify-center text-[10px] font-semibold text-foreground shrink-0">
                        {f.customer
                          .split(" ")
                          .map((x) => x[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div className="min-w-0">
                        <div className="text-foreground text-xs font-medium truncate">
                          {f.customer}
                        </div>
                        <div className="text-[10px] text-muted-foreground truncate">
                          {f.handle}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 max-w-md">
                    <div className="line-clamp-1 text-foreground/90">
                      {f.message}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-xs text-aqua">
                      #{f.theme.toLowerCase().split(" ")[0]}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-xs text-muted-foreground capitalize">
                      {f.channel}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <SentimentPill sentiment={f.sentiment} />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-1.5 w-16 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full bg-gradient-aqua rounded-full"
                          style={{ width: `${f.score}%` }}
                        />
                      </div>
                      <span className="text-muted-foreground font-mono">
                        {f.score}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <div>Showing 20 of {filtered.length}</div>
          <div className="flex items-center gap-1">
            {["‹", "1", "2", "3", "…", "›"].map((p, i) => (
              <button
                key={i}
                className={`h-7 min-w-[28px] rounded-lg text-[11px] ${p === "1" ? "bg-white/10 text-foreground" : "text-muted-foreground hover:bg-white/5"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="flex-1 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <motion.aside
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              transition={{ type: "spring", damping: 28 }}
              className="w-full sm:w-[440px] glass-strong border-l border-white/10 p-6 overflow-y-auto scrollbar-thin"
            >
              <div className="flex items-center justify-between">
                <SentimentPill sentiment={selected.sentiment} />
                <button
                  className="rounded-lg p-1 hover:bg-white/5 text-muted-foreground"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-aqua/50 to-pink/50 flex items-center justify-center text-xs font-semibold text-foreground">
                  {selected.customer
                    .split(" ")
                    .map((x) => x[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {selected.customer}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {selected.handle} · {selected.channel}
                  </div>
                </div>
              </div>
              <p className="mt-6 text-sm text-foreground/90 leading-relaxed">
                {selected.message}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <Meta label="Theme" value={selected.theme} />
                <Meta
                  label="Status"
                  value={selected.status.replace("_", " ")}
                />
                <Meta label="Score" value={String(selected.score)} />
                <Meta
                  label="Received"
                  value={new Date(selected.date).toLocaleDateString()}
                />
              </div>
              <div className="mt-6 rounded-2xl border border-pink/25 bg-pink/5 p-4">
                <div className="text-xs font-semibold text-pink flex items-center gap-1.5">
                  ✨ AI summary
                </div>
                <p className="mt-2 text-xs text-foreground/85 leading-relaxed">
                  Customer is highlighting a workflow friction that aligns with
                  the "{selected.theme}" theme. Consider linking to the related
                  report.
                </p>
              </div>
              <div className="mt-6 flex gap-2">
                <button onClick={() => handleActioned(selected.id)} className="flex-1 rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition">
                  Mark actioned
                </button>
                <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-foreground hover:bg-white/10 transition">
                  Assign
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm text-foreground capitalize">{value}</div>
    </div>
  );
}

function Filters({
  channel,
  sentiment,
  onChannel,
  onSentiment,
}: {
  channel: string;
  sentiment: string;
  onChannel: (s: string) => void;
  onSentiment: (s: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        label="Channel"
        value={channel}
        onChange={onChannel}
        options={["all", "app", "email", "twitter", "review", "chat", "survey"]}
      />
      <Select
        label="Sentiment"
        value={sentiment}
        onChange={onSentiment}
        options={["all", "positive", "neutral", "negative"]}
      />
      <button className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-white/10 transition">
        <Filter className="h-3.5 w-3.5" /> More
      </button>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="relative inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 pl-3 pr-2 py-2 text-xs text-muted-foreground hover:bg-white/10 transition cursor-pointer">
      <span>{label}:</span>
      <span className="text-foreground capitalize">{value}</span>
      <ChevronDown className="h-3 w-3" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer"
        aria-label={label}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
