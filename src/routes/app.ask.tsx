import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Sparkles,
  Plus,
  MessageSquare,
  ArrowRight,
  FileText,
} from "lucide-react";
import { GlassCard } from "@/components/loop/GlassCard";

export const Route = createFileRoute("/app/ask")({
  head: () => ({ meta: [{ title: "Ask LOOP — AI" }] }),
  component: Ask,
});

type Msg = {
  id: string;
  role: "user" | "ai";
  content: string;
  sources?: number;
  confidence?: number;
};

const SUGGESTIONS = [
  "What's driving negative feedback this week?",
  "Summarize churn signals from the last 30 days",
  "Which theme is growing fastest in Q4?",
  "Show me all mobile crash reports",
];

const HISTORY = [
  "Why did NPS drop in November?",
  "Top requests from enterprise plan",
  "Mobile crash themes this week",
  "Onboarding friction summary",
  "Positive drivers in December",
];

export default function AskComp() {
  return <Ask />;
}

function Ask() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "ai",
          content: `Based on ${29 + Math.floor(Math.random() * 40)} recent feedback items, three themes stand out:\n\n1. **iOS analytics crashes** — 14 mentions, up 240% this week.\n2. **Slack integration requests** — recurring across email + Twitter.\n3. **Positive reception of AI Themes** — 62% positive sentiment.\n\nI'd recommend prioritizing the iOS bug and drafting a Slack integration plan.`,
          sources: 29,
          confidence: 94,
        },
      ]);
      setTyping(false);
    }, 1200);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr] h-[calc(100vh-140px)]">
      <GlassCard className="p-4 hidden lg:flex flex-col">
        <button
          onClick={() => setMessages([])}
          className="w-full inline-flex items-center gap-2 rounded-xl bg-gradient-ai px-3 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition"
        >
          <Plus className="h-3.5 w-3.5" /> New chat
        </button>
        <div className="mt-6 text-[10px] uppercase tracking-widest text-muted-foreground">
          Recent
        </div>
        <nav className="mt-2 space-y-0.5 overflow-y-auto scrollbar-thin flex-1">
          {HISTORY.map((h, i) => (
            <button
              key={h}
              className={`w-full text-left rounded-xl px-3 py-2 text-xs transition ${i === 0 ? "bg-white/[0.06] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"}`}
            >
              <MessageSquare className="h-3 w-3 inline mr-2 opacity-70" /> {h}
            </button>
          ))}
        </nav>
      </GlassCard>

      <div className="glass rounded-3xl flex flex-col overflow-hidden">
        <div className="border-b border-white/8 px-6 py-4 flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-gradient-ai flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-[#070B14]" />
          </div>
          <div>
            <h2 className="font-display text-base font-semibold text-foreground">
              Ask LOOP
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Trained on your entire feedback graph · Answers with sources
            </p>
          </div>
          <span className="ml-auto text-[10px] font-medium bg-pink/15 text-pink px-2 py-0.5 rounded-md tracking-wider">
            GPT-LOOP v2
          </span>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-6">
          {messages.length === 0 ? (
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="mx-auto h-14 w-14 rounded-3xl bg-gradient-ai flex items-center justify-center animate-pulse-glow">
                <Sparkles className="h-6 w-6 text-[#070B14]" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">
                What would you like to know?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Ask any question about your customers, themes or feedback.
              </p>
              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-left rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition group"
                  >
                    <div className="flex items-start gap-2 text-sm text-foreground">
                      <ArrowRight className="h-3.5 w-3.5 text-aqua mt-0.5 group-hover:translate-x-0.5 transition" />{" "}
                      {s}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              <AnimatePresence>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {m.role === "user" ? (
                      <div className="flex justify-end">
                        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-4 py-2.5 text-sm text-foreground">
                          {m.content}
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-3">
                        <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-ai flex items-center justify-center">
                          <Sparkles className="h-4 w-4 text-[#070B14]" />
                        </div>
                        <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/5 border border-white/10 px-4 py-3 text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                          {m.content}
                          <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1 rounded-full bg-pink/15 text-pink px-1.5 py-0.5">
                              <Sparkles className="h-2.5 w-2.5" />{" "}
                              {m.confidence}% confidence
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <FileText className="h-2.5 w-2.5" /> {m.sources}{" "}
                              sources
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing && (
                <div className="flex gap-3">
                  <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-ai flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-[#070B14]" />
                  </div>
                  <div className="rounded-2xl rounded-bl-md bg-white/5 border border-white/10 px-4 py-3 text-sm flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-aqua animate-blink" />
                    <span className="h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:300ms]" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="border-t border-white/8 p-4"
        >
          <div className="max-w-3xl mx-auto flex items-center gap-2 rounded-2xl bg-white/5 border border-white/10 pl-4 pr-2 py-2 focus-within:border-aqua/50 focus-within:shadow-[0_0_0_4px_rgba(29,233,255,0.10)] transition">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask LOOP anything about your customers…"
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none py-1"
              aria-label="Ask LOOP"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition inline-flex items-center gap-1"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="max-w-3xl mx-auto mt-2 text-[10px] text-muted-foreground text-center">
            LOOP can make mistakes. Verify critical decisions against source
            feedback.
          </div>
        </form>
      </div>
    </div>
  );
}
