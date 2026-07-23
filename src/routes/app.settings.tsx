import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/loop/PageHeader";
import { GlassCard } from "@/components/loop/GlassCard";
import {
  Bell,
  CreditCard,
  Eye,
  KeyRound,
  Paintbrush,
  ShieldAlert,
  User2,
  Building2,
  Copy,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — LOOP" }] }),
  component: SettingsPage,
});

const TABS = [
  { id: "workspace", label: "Workspace", icon: Building2 },
  { id: "profile", label: "Profile", icon: User2 },
  { id: "security", label: "Security", icon: KeyRound },
  { id: "appearance", label: "Appearance", icon: Paintbrush },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "api", label: "API Keys", icon: Eye },
  { id: "danger", label: "Danger zone", icon: ShieldAlert },
] as const;

function SettingsPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("workspace");
  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Manage your workspace, security, appearance and integrations."
      />
      <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
        <GlassCard className="p-2 h-max">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                tab === t.id
                  ? "bg-white/[0.06] text-foreground"
                  : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
                t.id === "danger" && "text-[#FF5D73] hover:text-[#FF5D73]",
              )}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </GlassCard>

        <div className="space-y-4">
          {tab === "workspace" && (
            <>
              <Panel title="Workspace details">
                <Field label="Workspace name" defaultValue="Acme Inc." />
                <Field
                  label="Workspace URL"
                  defaultValue="acme"
                  suffix=".loop.io"
                />
                <Field label="Support email" defaultValue="support@acme.com" />
              </Panel>
              <Panel title="Integrations">
                <IntegrationRow
                  name="Slack"
                  desc="Post new negative feedback and mentions"
                  connected
                />
                <IntegrationRow
                  name="Linear"
                  desc="Turn feedback into Linear issues"
                />
                <IntegrationRow name="Jira" desc="Sync themes to Jira epics" />
                <IntegrationRow
                  name="Zapier"
                  desc="Trigger any workflow from LOOP"
                  connected
                />
              </Panel>
            </>
          )}
          {tab === "profile" && (
            <Panel title="Profile">
              <Field label="Full name" defaultValue="Lena Novak" />
              <Field label="Email" defaultValue="lena@acme.com" />
              <Field label="Role" defaultValue="Head of Product" />
            </Panel>
          )}
          {tab === "security" && (
            <>
              <Panel title="Password">
                <Field label="New password" type="password" defaultValue="" />
                <Field label="Confirm" type="password" defaultValue="" />
              </Panel>
              <Panel title="Two-factor">
                <Toggle label="Enable 2FA with authenticator app" defaultOn />
                <Toggle label="Require SSO for @acme.com" defaultOn />
              </Panel>
            </>
          )}
          {tab === "appearance" && (
            <Panel title="Appearance">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { n: "Aurora", g: "linear-gradient(135deg,#1DE9FF,#FF4FD8)" },
                  { n: "Nebula", g: "linear-gradient(135deg,#7CFFCB,#1DE9FF)" },
                  { n: "Solar", g: "linear-gradient(135deg,#FFC857,#FF4FD8)" },
                ].map((t, i) => (
                  <button
                    key={t.n}
                    className={cn(
                      "rounded-2xl p-4 border transition",
                      i === 0
                        ? "border-aqua ring-glow-aqua"
                        : "border-white/10 hover:bg-white/5",
                    )}
                  >
                    <div
                      className="h-16 rounded-xl"
                      style={{ background: t.g }}
                    />
                    <div className="mt-2 text-xs text-foreground font-medium">
                      {t.n}
                    </div>
                  </button>
                ))}
              </div>
              <Toggle label="Reduce motion" />
              <Toggle label="Compact density" />
            </Panel>
          )}
          {tab === "notifications" && (
            <Panel title="Notifications">
              <Toggle label="Weekly Voice of Customer email" defaultOn />
              <Toggle label="Real-time alerts for negative spikes" defaultOn />
              <Toggle label="Mentions in comments" defaultOn />
              <Toggle label="Product updates from LOOP" />
            </Panel>
          )}
          {tab === "billing" && (
            <>
              <Panel title="Plan">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <div className="text-xs text-muted-foreground">
                      Current plan
                    </div>
                    <div className="mt-0.5 font-display text-xl font-semibold text-foreground">
                      Growth
                    </div>
                    <div className="text-xs text-muted-foreground">
                      $79 × 12 seats · Renews Jan 4, 2026
                    </div>
                  </div>
                  <button className="rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14]">
                    Manage plan
                  </button>
                </div>
              </Panel>
              <Panel title="Payment method">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-12 rounded-lg bg-gradient-aqua" />
                    <div>
                      <div className="text-foreground">Visa •••• 4242</div>
                      <div className="text-xs text-muted-foreground">
                        Expires 08 / 27
                      </div>
                    </div>
                  </div>
                  <button className="text-xs text-muted-foreground hover:text-foreground">
                    Update
                  </button>
                </div>
              </Panel>
            </>
          )}
          {tab === "api" && (
            <Panel title="API keys">
              {[
                {
                  name: "Production",
                  key: "loop_live_sk_1a2b•••••••••••••eF9d",
                },
                {
                  name: "Development",
                  key: "loop_test_sk_9x8y•••••••••••••kQ2m",
                },
              ].map((k) => (
                <div
                  key={k.name}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm"
                >
                  <div>
                    <div className="text-foreground">{k.name}</div>
                    <div className="text-xs font-mono text-muted-foreground mt-0.5">
                      {k.key}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button
                      className="rounded-lg p-2 hover:bg-white/5 text-muted-foreground"
                      aria-label="Copy"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      className="rounded-lg p-2 hover:bg-white/5 text-muted-foreground"
                      aria-label="Revoke"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-foreground hover:bg-white/10 transition">
                + Generate new key
              </button>
            </Panel>
          )}
          {tab === "danger" && (
            <Panel title="Danger zone" tone="danger">
              <div className="flex items-center justify-between rounded-2xl border border-[#FF5D73]/30 bg-[#FF5D73]/5 p-4">
                <div>
                  <div className="text-sm text-foreground">
                    Delete workspace
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    This action is permanent and cannot be undone.
                  </p>
                </div>
                <button className="rounded-xl bg-[#FF5D73] px-3 py-2 text-xs font-semibold text-white hover:brightness-110 transition">
                  Delete workspace
                </button>
              </div>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  children,
  tone,
}: {
  title: string;
  children: React.ReactNode;
  tone?: "danger";
}) {
  return (
    <GlassCard className="p-6">
      <h3
        className={cn(
          "font-display text-lg font-semibold mb-4",
          tone === "danger" ? "text-[#FF5D73]" : "text-foreground",
        )}
      >
        {title}
      </h3>
      <div className="space-y-4">{children}</div>
    </GlassCard>
  );
}

function Field({
  label,
  defaultValue = "",
  type = "text",
  suffix,
}: {
  label: string;
  defaultValue?: string;
  type?: string;
  suffix?: string;
}) {
  return (
    <div>
      <label className="text-xs text-muted-foreground">{label}</label>
      <div className="mt-1.5 flex items-stretch rounded-xl bg-white/5 border border-white/10 overflow-hidden focus-within:border-aqua/50 transition">
        <input
          defaultValue={defaultValue}
          type={type}
          className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-foreground focus:outline-none"
        />
        {suffix && (
          <span className="px-3 py-2.5 text-xs text-muted-foreground border-l border-white/10 bg-white/[0.02]">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function Toggle({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-sm text-foreground">{label}</span>
      <button
        onClick={() => setOn(!on)}
        className={cn(
          "relative h-6 w-11 rounded-full transition",
          on ? "bg-gradient-aqua" : "bg-white/10",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            on ? "translate-x-5" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  );
}

function IntegrationRow({
  name,
  desc,
  connected,
}: {
  name: string;
  desc: string;
  connected?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-gradient-aqua flex items-center justify-center text-[10px] font-bold text-[#070B14]">
          {name[0]}
        </div>
        <div>
          <div className="text-sm text-foreground">{name}</div>
          <div className="text-xs text-muted-foreground">{desc}</div>
        </div>
      </div>
      <button
        className={cn(
          "rounded-xl px-3 py-1.5 text-xs font-semibold transition",
          connected
            ? "border border-white/10 bg-white/5 text-foreground hover:bg-white/10"
            : "bg-gradient-aqua text-[#070B14] hover:brightness-110",
        )}
      >
        {connected ? "Connected" : "Connect"}
      </button>
    </div>
  );
}
