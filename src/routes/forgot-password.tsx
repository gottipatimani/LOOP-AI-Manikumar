import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthInput, AuthLayout } from "@/components/loop/AuthLayout";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — LOOP" }] }),
  component: Page,
});

function Page() {
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="We'll email you a secure link to reset it"
      footer={
        <>
          <Link to="/login" className="text-aqua hover:brightness-125">
            Back to log in
          </Link>
        </>
      }
    >
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <AuthInput
          label="Work email"
          id="email"
          type="email"
          placeholder="you@company.com"
        />
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-aqua px-4 py-2.5 text-sm font-semibold text-[#070B14] hover:brightness-110 transition"
        >
          Send reset link
        </button>
      </form>
    </AuthLayout>
  );
}
