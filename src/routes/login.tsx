import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { AuthInput, AuthLayout, OAuthRow } from "@/components/loop/AuthLayout";
import { loginUser } from "@/lib/api";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — LOOP" },
      { name: "description", content: "Log in to LOOP." },
    ],
  }),
  component: Page,
});

function Page() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@loop.app");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await loginUser(email, password);
      await router.navigate({ to: "/app" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to your LOOP workspace"
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="text-aqua hover:brightness-125">
            Sign up
          </Link>
        </>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <OAuthRow />
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
          <div className="h-px flex-1 bg-white/10" /> or{" "}
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <AuthInput
          label="Work email"
          id="email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <AuthInput
          label="Password"
          id="password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error ? <p className="text-sm text-pink">{error}</p> : null}
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input
              type="checkbox"
              className="rounded bg-white/5 border-white/10"
            />{" "}
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="text-aqua hover:brightness-125"
          >
            Forgot password?
          </Link>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-aqua px-4 py-2.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition disabled:opacity-70"
        >
          {loading ? "Signing in…" : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
}
