import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Layers,
  MessageSquare,
  LineChart,
  ShieldCheck,
  Workflow,
  Wand2,
  Check,
  Star,
  Play,
} from "lucide-react";
import { MarketingNav } from "@/components/loop/MarketingNav";
import { MarketingFooter } from "@/components/loop/MarketingFooter";
import { AuroraBackground } from "@/components/loop/AuroraBackground";
import { GlassCard } from "@/components/loop/GlassCard";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="relative overflow-hidden">
      <AuroraBackground />
      <MarketingNav />
      <Hero />
      <LogoStrip />
      <DashboardPreview />
      <Features />
      <AIDemo />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <MarketingFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative pt-40 pb-20 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur-md"
      >
        <Sparkles className="h-3 w-3 text-aqua" />
        Introducing LOOP 2.0 — AI themes, in real time
        <ArrowRight className="h-3 w-3" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="mx-auto mt-6 max-w-4xl font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.03]"
      >
        Every piece of feedback,{" "}
        <span className="text-gradient-aurora">turned into a decision.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed"
      >
        LOOP is the AI customer feedback intelligence platform for product teams
        that ship what customers actually want. Themes, sentiment, and answers —
        instantly.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <Link
          to="/signup"
          className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-aqua px-5 py-3 text-sm font-semibold text-[#070B14] shadow-[0_10px_40px_rgba(29,233,255,0.35)] hover:brightness-110 transition"
        >
          Start free trial{" "}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
        <button className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-foreground hover:bg-white/10 transition backdrop-blur-md">
          <Play className="h-4 w-4 text-aqua" /> Watch 2‑min demo
        </button>
      </motion.div>

      <div className="mt-6 flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Check className="h-3 w-3 text-aqua" /> Free 14‑day trial
        </div>
        <div className="flex items-center gap-1">
          <Check className="h-3 w-3 text-aqua" /> No credit card
        </div>
        <div className="flex items-center gap-1">
          <Check className="h-3 w-3 text-aqua" /> SOC2 ready
        </div>
      </div>
    </section>
  );
}

function LogoStrip() {
  const logos = [
    "Northwind",
    "Vertex",
    "Helio",
    "Kepler",
    "Aster",
    "Loom.io",
    "Origin",
  ];
  return (
    <div className="mx-auto max-w-5xl px-6">
      <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Trusted by product teams at
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
        {logos.map((l) => (
          <span
            key={l}
            className="font-display text-lg text-muted-foreground/80"
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function DashboardPreview() {
  return (
    <section className="relative mx-auto mt-20 max-w-6xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        <div className="absolute -inset-x-10 -top-10 h-64 rounded-full bg-aqua/20 blur-[100px]" />
        <div className="glass rounded-[28px] p-3 relative">
          <div className="rounded-[22px] bg-[#0A1120] border border-white/5 overflow-hidden">
            {/* Faux dashboard */}
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5D73]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFC857]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#00E676]/70" />
              </div>
              <div className="text-[10px] font-mono text-muted-foreground">
                app.loop.io/dashboard
              </div>
              <div className="w-14" />
            </div>
            <div className="grid grid-cols-12 gap-3 p-4">
              <div className="col-span-3 hidden md:block glass rounded-2xl p-4 space-y-2">
                {[
                  "Dashboard",
                  "Feedback",
                  "Analytics",
                  "Themes",
                  "Ask LOOP",
                ].map((n, i) => (
                  <div
                    key={n}
                    className={`text-xs px-2 py-1.5 rounded-lg ${i === 0 ? "bg-white/8 text-foreground" : "text-muted-foreground"}`}
                  >
                    {n}
                  </div>
                ))}
              </div>
              <div className="col-span-12 md:col-span-9 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { l: "Feedback", v: "12,481", d: "+18%" },
                    { l: "Positive", v: "62%", d: "+4%" },
                    { l: "AI themes", v: "127", d: "+12" },
                  ].map((k) => (
                    <div key={k.l} className="glass rounded-2xl p-3">
                      <div className="text-[10px] text-muted-foreground">
                        {k.l}
                      </div>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="font-display text-xl font-semibold text-foreground">
                          {k.v}
                        </span>
                        <span className="text-[10px] text-[#00E676]">
                          {k.d}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="glass rounded-2xl p-4 h-48 relative overflow-hidden">
                  <div className="text-[10px] text-muted-foreground">
                    Feedback volume
                  </div>
                  <svg viewBox="0 0 400 120" className="mt-2 w-full h-32">
                    <defs>
                      <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="#1DE9FF"
                          stopOpacity="0.5"
                        />
                        <stop
                          offset="100%"
                          stopColor="#1DE9FF"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,90 C40,80 60,50 100,55 C140,60 160,30 200,40 C240,50 260,20 300,25 C340,30 370,15 400,10 L400,120 L0,120 Z"
                      fill="url(#g)"
                    />
                    <path
                      d="M0,90 C40,80 60,50 100,55 C140,60 160,30 200,40 C240,50 260,20 300,25 C340,30 370,15 400,10"
                      fill="none"
                      stroke="#1DE9FF"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass rounded-2xl p-4">
                    <div className="text-[10px] text-muted-foreground">
                      Top theme
                    </div>
                    <div className="mt-1 text-sm text-foreground">
                      Onboarding friction
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full w-[68%] bg-gradient-aqua rounded-full" />
                    </div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-[10px] text-muted-foreground">
                      Ask LOOP
                    </div>
                    <div className="mt-1 text-sm text-foreground">
                      "Why did NPS drop in Nov?"
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-pink">
                      <Sparkles className="h-3 w-3" /> Answered in 1.2s
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="hidden lg:block absolute -left-14 top-1/2 -translate-y-1/2 w-56"
        >
          <GlassCard className="p-4 animate-float">
            <div className="flex items-center gap-2 text-xs">
              <div className="h-6 w-6 rounded-full bg-gradient-ai flex items-center justify-center">
                <Sparkles className="h-3 w-3 text-[#070B14]" />
              </div>
              <span className="text-foreground font-medium">AI Insight</span>
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground leading-relaxed">
              Negative feedback for{" "}
              <span className="text-pink">iOS crashes</span> is up 240% this
              week.
            </p>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="hidden lg:block absolute -right-16 top-24 w-60"
        >
          <GlassCard className="p-4 animate-float [animation-delay:-2s]">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Sentiment
            </div>
            <div className="mt-2 flex items-end gap-2">
              <div className="text-3xl font-display font-semibold text-gradient-aqua">
                62%
              </div>
              <div className="text-xs text-[#00E676] mb-1">+4.1%</div>
            </div>
            <div className="mt-2 flex gap-0.5">
              {[10, 14, 9, 18, 13, 20, 17, 22, 19, 24].map((h, i) => (
                <div
                  key={i}
                  className="w-2 rounded-sm bg-aqua/60"
                  style={{ height: h + "px" }}
                />
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Features() {
  const items = [
    {
      icon: Layers,
      title: "AI Themes",
      desc: "Automatically cluster feedback into evolving themes with confidence scores.",
      tint: "aqua",
    },
    {
      icon: MessageSquare,
      title: "Ask LOOP",
      desc: "A ChatGPT-like assistant that answers questions about your customers, with sources.",
      tint: "pink",
    },
    {
      icon: LineChart,
      title: "Sentiment analytics",
      desc: "Track sentiment across channels, cohorts and features — in real time.",
      tint: "aqua",
    },
    {
      icon: Workflow,
      title: "Every channel",
      desc: "Reviews, in-app, email, Slack, X and surveys — one unified inbox.",
      tint: "aqua",
    },
    {
      icon: ShieldCheck,
      title: "Enterprise ready",
      desc: "SOC2, SSO, granular roles, audit logs, EU data residency.",
      tint: "aqua",
    },
    {
      icon: Wand2,
      title: "Voice of Customer",
      desc: "One-click executive-grade reports your team will actually read.",
      tint: "pink",
    },
  ];
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 mt-32">
      <SectionHead
        tag="Platform"
        title={
          <>
            An operating system for{" "}
            <span className="text-gradient-aqua">customer intelligence</span>
          </>
        }
        subtitle="Six primitives that turn thousands of unstructured signals into a single, decision-ready surface."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard hover className="p-6 h-full">
              <div
                className={`h-11 w-11 rounded-2xl flex items-center justify-center ${f.tint === "pink" ? "bg-gradient-ai" : "bg-gradient-aqua"}`}
              >
                <f.icon className="h-5 w-5 text-[#070B14]" strokeWidth={2.2} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function AIDemo() {
  return (
    <section className="mx-auto max-w-6xl px-6 mt-32">
      <div className="grid gap-8 lg:grid-cols-2 items-center">
        <div>
          <SectionHead
            align="left"
            tag="Ask LOOP"
            title={
              <>
                Talk to{" "}
                <span className="text-gradient-aurora">every customer</span> at
                once
              </>
            }
            subtitle="A conversational surface trained on your entire feedback graph. Cited answers, confidence scores, and follow-ups."
          />
          <ul className="mt-6 space-y-3">
            {[
              "Ask complex, ad-hoc questions in plain English",
              "Every answer is sourced to real feedback items",
              "Save chats as living reports for your team",
            ].map((t) => (
              <li
                key={t}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <Check className="h-4 w-4 text-aqua mt-0.5" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <GlassCard className="p-5">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
            Chat with LOOP
          </div>
          <div className="mt-3 space-y-3">
            <div className="flex justify-end">
              <div className="max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-3.5 py-2 text-sm text-foreground">
                What's driving negative feedback for mobile users in December?
              </div>
            </div>
            <div className="flex gap-2">
              <div className="h-7 w-7 shrink-0 rounded-full bg-gradient-ai flex items-center justify-center">
                <Sparkles className="h-3.5 w-3.5 text-[#070B14]" />
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-foreground">
                Three themes are driving the spike:
                <ol className="mt-1.5 space-y-1 text-muted-foreground list-decimal list-inside text-[13px]">
                  <li>
                    <span className="text-foreground">
                      iOS analytics tab crashes
                    </span>{" "}
                    — 14 mentions
                  </li>
                  <li>
                    <span className="text-foreground">
                      Slow load after 3.4 release
                    </span>{" "}
                    — 9 mentions
                  </li>
                  <li>
                    <span className="text-foreground">
                      Push notifications duplicated
                    </span>{" "}
                    — 6 mentions
                  </li>
                </ol>
                <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1 rounded-full bg-pink/15 text-pink px-1.5 py-0.5">
                    <Sparkles className="h-2.5 w-2.5" /> 96% confidence
                  </span>
                  <span>Sources: 29 feedback items</span>
                </div>
              </div>
            </div>
            <div className="flex gap-1.5 items-center pl-9 text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua animate-blink" />
              <span className="h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-aqua animate-blink [animation-delay:300ms]" />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Connect every channel",
      d: "Import from reviews, in-app, email, Slack, X and surveys in minutes.",
    },
    {
      n: "02",
      t: "AI understands it",
      d: "Themes, sentiment, entities and priority — enriched automatically.",
    },
    {
      n: "03",
      t: "Decide with confidence",
      d: "Dashboards, reports and Ask LOOP make it obvious what to ship next.",
    },
  ];
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 mt-32">
      <SectionHead
        tag="How it works"
        title={
          <>
            From <span className="text-gradient-aqua">chaos</span> to clarity in
            a day
          </>
        }
        subtitle="Onboarding is minutes, not months. LOOP fits into whatever stack you already have."
      />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map((s) => (
          <GlassCard key={s.n} hover className="p-6">
            <div className="font-mono text-xs text-aqua">{s.n}</div>
            <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
              {s.t}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {s.d}
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      q: "LOOP is the first feedback tool my product team actually opens every morning. It replaced 4 tools.",
      a: "Sarah Kim",
      r: "Head of Product, Vertex",
    },
    {
      q: "The AI themes surface is uncanny. We found a churn driver in week one that had been hiding in reviews for months.",
      a: "Diego Rossi",
      r: "VP Research, Northwind",
    },
    {
      q: "Ask LOOP is what execs demo to the board. Beautiful, fast, and shockingly accurate.",
      a: "Marcus Cole",
      r: "CEO, Kepler",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 mt-32">
      <SectionHead
        tag="Loved by teams"
        title={
          <>
            The product intelligence layer{" "}
            <span className="text-gradient-aurora">modern teams</span> pick
          </>
        }
      />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {items.map((t) => (
          <GlassCard key={t.a} hover className="p-6">
            <div className="flex gap-0.5 text-aqua">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />
              ))}
            </div>
            <p className="mt-3 text-sm text-foreground leading-relaxed">
              "{t.q}"
            </p>
            <div className="mt-4 text-xs text-muted-foreground">
              <div className="font-medium text-foreground">{t.a}</div>
              {t.r}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      per: "for small teams",
      features: [
        "1,000 feedback items",
        "3 seats",
        "Basic themes",
        "Community support",
      ],
    },
    {
      name: "Growth",
      price: "$79",
      per: "per user / mo",
      featured: true,
      features: [
        "Unlimited feedback",
        "AI themes & Ask LOOP",
        "Slack, Linear, Jira",
        "Priority support",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      per: "for scale-ups",
      features: [
        "SSO / SAML",
        "Audit logs",
        "EU residency",
        "Solution engineer",
      ],
    },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 mt-32">
      <SectionHead
        tag="Pricing"
        title={
          <>
            Simple, <span className="text-gradient-aqua">predictable</span>{" "}
            pricing
          </>
        }
        subtitle="Start free. Upgrade when the AI is doing the work of your first analyst."
      />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <GlassCard
            key={t.name}
            hover
            className={`p-6 relative ${t.featured ? "ring-glow-aqua" : ""}`}
          >
            {t.featured && (
              <div className="absolute -top-3 left-6 rounded-full bg-gradient-aqua px-3 py-1 text-[10px] font-semibold text-[#070B14] tracking-wider">
                MOST POPULAR
              </div>
            )}
            <div className="text-sm font-medium text-foreground">{t.name}</div>
            <div className="mt-3 flex items-baseline gap-1">
              <div className="font-display text-4xl font-semibold text-foreground">
                {t.price}
              </div>
              <div className="text-xs text-muted-foreground">{t.per}</div>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              {t.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <Check className="h-4 w-4 text-aqua" /> {f}
                </li>
              ))}
            </ul>
            <Link
              to="/signup"
              className={`mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                t.featured
                  ? "bg-gradient-aqua text-[#070B14] hover:brightness-110"
                  : "border border-white/10 bg-white/5 text-foreground hover:bg-white/10"
              }`}
            >
              Get started
            </Link>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const qs = [
    {
      q: "How does LOOP handle sensitive data?",
      a: "All data is encrypted at rest and in transit. We're SOC2 Type II ready with optional EU residency.",
    },
    {
      q: "Which channels do you support?",
      a: "Reviews (App Store, Play Store, G2, Capterra), in-app widgets, email, Slack, X, surveys, and custom webhooks.",
    },
    {
      q: "Can I try it for free?",
      a: "Yes — the Starter plan is free forever, and every paid plan includes a 14-day trial.",
    },
    {
      q: "How accurate is the AI?",
      a: "Our themes and sentiment models are fine-tuned per workspace and typically reach 94%+ agreement with human raters.",
    },
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 mt-32">
      <SectionHead
        tag="FAQ"
        title={
          <>
            Questions, <span className="text-gradient-aqua">answered</span>
          </>
        }
      />
      <div className="mt-10 space-y-3">
        {qs.map((f) => (
          <details
            key={f.q}
            className="group glass rounded-2xl px-5 py-4 open:ring-glow-aqua transition"
          >
            <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-medium text-foreground">
              {f.q}
              <span className="h-6 w-6 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground group-open:rotate-45 transition">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-5xl px-6 mt-32">
      <div className="relative overflow-hidden rounded-[32px] p-12 text-center glass">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(600px_200px_at_50%_50%,rgba(29,233,255,0.18),transparent)]" />
        <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-aqua/20 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-pink/20 blur-3xl" />
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight">
          Ship what your customers{" "}
          <span className="text-gradient-aurora">actually want</span>
        </h2>
        <p className="mt-4 mx-auto max-w-xl text-muted-foreground">
          Join hundreds of product teams using LOOP to turn feedback into their
          edge.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-aqua px-6 py-3 text-sm font-semibold text-[#070B14] shadow-[0_10px_40px_rgba(29,233,255,0.35)] hover:brightness-110 transition"
          >
            Start free trial <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-foreground hover:bg-white/10 transition"
          >
            Talk to sales
          </Link>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  tag,
  title,
  subtitle,
  align = "center",
}: {
  tag: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div
        className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground ${align === "center" ? "" : ""}`}
      >
        <Zap className="h-3 w-3 text-aqua" /> {tag}
      </div>
      <h2
        className={`mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight ${align === "center" ? "mx-auto max-w-3xl" : "max-w-2xl"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-muted-foreground ${align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
