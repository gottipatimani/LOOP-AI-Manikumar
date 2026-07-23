import { cn } from "@/lib/utils";

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative">
        <div className="h-8 w-8 rounded-xl bg-gradient-aqua ring-glow-aqua flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 text-[#070B14]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
          >
            <path strokeLinecap="round" d="M4 12a8 8 0 1 0 8-8" />
            <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
          </svg>
        </div>
        <div className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-pink shadow-[0_0_10px_var(--pink)]" />
      </div>
      {showText && (
        <span className="font-display text-lg font-semibold tracking-tight text-foreground">
          LOOP
        </span>
      )}
    </div>
  );
}
