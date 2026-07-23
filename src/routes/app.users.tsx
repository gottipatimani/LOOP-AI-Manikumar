import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/loop/PageHeader";
import { GlassCard } from "@/components/loop/GlassCard";
import { USERS } from "@/data/loop-dummy";
import { Plus, X, Search, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/app/users")({
  head: () => ({ meta: [{ title: "Team — LOOP" }] }),
  component: UsersPage,
});

function UsersPage() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <PageHeader
        title="Team"
        subtitle="Manage members, roles and access across your workspace."
        actions={
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-aqua px-3.5 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition"
          >
            <Plus className="h-3.5 w-3.5" /> Invite member
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        {[
          {
            l: "Members",
            v: USERS.filter((u) => u.status === "Active").length,
          },
          {
            l: "Invited",
            v: USERS.filter((u) => u.status === "Invited").length,
          },
          { l: "Roles", v: 5 },
        ].map((s) => (
          <GlassCard key={s.l} className="p-5">
            <div className="text-xs text-muted-foreground">{s.l}</div>
            <div className="mt-1 font-display text-3xl font-semibold text-foreground">
              {s.v}
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-4">
        <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 mb-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search members…"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-widest text-muted-foreground">
              <th className="px-3 py-2 font-medium">Member</th>
              <th className="px-3 py-2 font-medium">Role</th>
              <th className="px-3 py-2 font-medium">Status</th>
              <th className="px-3 py-2 font-medium">Last active</th>
              <th className="px-3 py-2 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {USERS.map((u) => (
              <tr
                key={u.email}
                className="border-t border-white/5 hover:bg-white/[0.03] transition"
              >
                <td className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-aqua/40 to-pink/40 flex items-center justify-center text-[10px] font-semibold text-foreground">
                      {u.initials}
                    </div>
                    <div>
                      <div className="text-foreground font-medium text-xs">
                        {u.name}
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {u.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-foreground">{u.role}</td>
                <td className="px-3 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                      u.status === "Active"
                        ? "bg-[#00E676]/10 text-[#00E676] border-[#00E676]/25"
                        : u.status === "Invited"
                          ? "bg-aqua/10 text-aqua border-aqua/25"
                          : "bg-white/5 text-muted-foreground border-white/10"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${u.status === "Active" ? "bg-[#00E676]" : u.status === "Invited" ? "bg-aqua" : "bg-muted-foreground"}`}
                    />
                    {u.status}
                  </span>
                </td>
                <td className="px-3 py-3 text-xs text-muted-foreground">
                  {u.last}
                </td>
                <td className="px-3 py-3 text-right">
                  <button className="text-xs text-muted-foreground hover:text-foreground">
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <div className="mt-6">
        <h3 className="font-display text-lg font-semibold text-foreground mb-3">
          Recent activity
        </h3>
        <GlassCard className="divide-y divide-white/5">
          {[
            {
              u: "Lena Novak",
              a: "generated the Voice of Customer report",
              t: "2m",
            },
            {
              u: "Marcus Cole",
              a: "added a comment on 'Onboarding deep dive'",
              t: "1h",
            },
            { u: "Priya Patel", a: "marked 12 items as actioned", t: "3h" },
            { u: "Ava Chen", a: "invited jonas@acme.com", t: "1d" },
          ].map((e, i) => (
            <div key={i} className="flex items-center gap-3 px-5 py-3 text-xs">
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-aqua/40 to-pink/40 flex items-center justify-center text-[10px] font-semibold text-foreground">
                {e.u
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </div>
              <div className="flex-1">
                <span className="text-foreground font-medium">{e.u}</span>{" "}
                <span className="text-muted-foreground">{e.a}</span>
              </div>
              <div className="text-muted-foreground">{e.t}</div>
            </div>
          ))}
        </GlassCard>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              className="relative glass-strong rounded-[28px] p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Invite a member
                </h3>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1 hover:bg-white/5 text-muted-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                They'll get an email with a secure invite link.
              </p>
              <div className="mt-4 space-y-3">
                <input
                  placeholder="Email address"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-aqua/50 transition"
                />
                <select className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-foreground focus:outline-none">
                  <option>Admin</option>
                  <option>Editor</option>
                  <option>Viewer</option>
                </select>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-aqua" /> SSO enforced
                  for @acme.com
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-foreground hover:bg-white/10 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-gradient-aqua px-3 py-2 text-xs font-semibold text-[#070B14] hover:brightness-110 transition"
                >
                  Send invite
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
