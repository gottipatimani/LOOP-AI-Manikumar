import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { AuroraBackground } from "./AuroraBackground";

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-16">
      <AuroraBackground />
      <div className="absolute top-6 left-6">
        <Link to="/">
          <Logo />
        </Link>
      </div>

      <div className="w-full max-w-md">
        <div className="glass rounded-3xl p-8 sm:p-10">
          <div className="mb-8">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>
        {footer && (
          <div className="mt-6 text-center text-sm text-muted-foreground">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function AuthInput({
  label,
  id,
  type = "text",
  placeholder,
  autoComplete,
  value,
  onChange,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-aqua/50 focus:bg-white/10 focus:shadow-[0_0_0_4px_rgba(29,233,255,0.10)] transition"
      />
    </div>
  );
}

export function OAuthRow() {
  return (
    <div className="grid grid-cols-2 gap-2">
      {["Google", "GitHub"].map((p) => (
        <button
          key={p}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground hover:bg-white/10 transition inline-flex items-center justify-center gap-2"
        >
          <span className="h-4 w-4 rounded-sm bg-gradient-aqua" />
          {p}
        </button>
      ))}
    </div>
  );
}
