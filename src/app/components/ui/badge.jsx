import { cn } from "@/app/lib/utils";

const VARIANTS = {
  default: "border-lime/25 bg-lime/10 text-lime",
  outline: "border-white/15 bg-white/[0.02] text-ink/70",
  muted: "border-white/[0.07] bg-white/[0.03] text-muted",
};

export function Badge({ className, variant = "default", ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
