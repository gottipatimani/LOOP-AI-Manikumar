import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { AuthInput, AuthLayout, OAuthRow } from "@/components/loop/AuthLayout";
import { registerUser } from "@/lib/api";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — LOOP" },
      { name: "description", content: "Create your LOOP workspace." },
    ],
  }),
  component: Page,
});

function Page() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await registerUser(name, email, password);
      await router.navigate({ to: "/app" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Create your workspace"
      subtitle="Start turning feedback into decisions in minutes"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-aqua hover:brightness-125">
            Log in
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
          label="Full name"
          id="name"
          placeholder="Ada Lovelace"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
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
          placeholder="At least 10 characters"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error ? <p className="text-sm text-pink">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-aqua px-4 py-2.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition disabled:opacity-70"
        >
          {loading ? "Creating workspace…" : "Create workspace"}
        </button>
        <p className="text-[11px] text-muted-foreground text-center">
          By continuing you agree to LOOP's Terms and Privacy Policy.
        </p>
      </form>
    </AuthLayout>
  );
}
