import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/loop/PageHeader";
import { GlassCard } from "@/components/loop/GlassCard";
import { motion } from "framer-motion";
import { getCurrentUser, updateProfile } from "@/lib/api";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile — LOOP" }] }),
  component: Profile,
});

function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", timezone: "UTC", language: "English", team: "Product", bio: "" });

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await getCurrentUser();
        setUser(data.user);
        setForm({
          name: data.user.name || "",
          timezone: data.user.timezone || "UTC",
          language: data.user.language || "English",
          team: data.user.team || "Product",
          bio: data.user.bio || "",
        });
      } catch {
        router.navigate({ to: "/login" });
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, [router]);

  async function handleSave() {
    setSaving(true);
    try {
      await updateProfile(form);
      const refreshed = await getCurrentUser();
      setUser(refreshed.user);
    } finally {
      setSaving(false);
    }
  }

  if (loading || !user) {
    return <div className="text-sm text-muted-foreground">Loading your profile…</div>;
  }

  return (
    <div>
      <PageHeader
        title="Your profile"
        subtitle="How your teammates see you across LOOP."
      />
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <GlassCard className="p-6 text-center relative overflow-hidden">
          <div className="absolute -top-16 -left-16 h-40 w-40 rounded-full bg-aqua/25 blur-3xl" />
          <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-pink/25 blur-3xl" />
          <div className="relative">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-aqua to-pink p-[3px]"
            >
              <div className="h-full w-full rounded-full bg-[#0C1220] flex items-center justify-center font-display text-2xl font-semibold text-foreground">
                LN
              </div>
            </motion.div>
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
              {user.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {user.role} · {user.team}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { l: "Reports", v: 24 },
                { l: "Themes", v: 41 },
                { l: "Actions", v: 312 },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="font-display text-lg font-semibold text-foreground">
                    {s.v}
                  </div>
                  <div className="text-[10px] text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              About
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Full name</div>
                <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="text-foreground mt-1">{user.email}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Team</div>
                <input value={form.team} onChange={(event) => setForm((current) => ({ ...current, team: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Time zone</div>
                <input value={form.timezone} onChange={(event) => setForm((current) => ({ ...current, timezone: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Language</div>
                <input value={form.language} onChange={(event) => setForm((current) => ({ ...current, language: event.target.value }))} className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Joined</div>
                <div className="text-foreground mt-1">{new Date(user.joinedAt || Date.now()).toLocaleDateString()}</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs text-muted-foreground">Bio</div>
                <textarea value={form.bio} onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))} className="mt-1 min-h-24 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground" />
              </div>
            </div>
            <button onClick={handleSave} disabled={saving} className="mt-4 rounded-xl bg-gradient-aqua px-4 py-2 text-sm font-semibold text-[#070B14]">{saving ? "Saving…" : "Save profile"}</button>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              Activity
            </h3>
            <div className="space-y-3">
              {[
                { d: "Today", e: "Generated Voice of Customer report" },
                { d: "Yesterday", e: "Marked 14 items as actioned" },
                { d: "Dec 10", e: "Invited 2 new members" },
                { d: "Dec 09", e: "Created 'Mobile crashes' theme" },
              ].map((a) => (
                <div key={a.e} className="flex items-center gap-3 text-sm">
                  <div className="h-2 w-2 rounded-full bg-aqua shadow-[0_0_10px_var(--aqua)]" />
                  <div className="text-foreground">{a.e}</div>
                  <div className="ml-auto text-xs text-muted-foreground">
                    {a.d}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
