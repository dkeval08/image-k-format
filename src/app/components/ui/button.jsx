import { cn } from "@/app/lib/utils";

const VARIANTS = {
  default:
    "bg-lime text-[#0a0b06] shadow-[0_16px_44px_-18px_rgba(215,255,95,0.7)] hover:bg-[#e4ff86] active:translate-y-px",
  outline:
    "border border-line bg-white/[0.025] text-ink hover:border-white/25 hover:bg-white/[0.06]",
  ghost: "text-muted hover:bg-white/[0.05] hover:text-ink",
  subtle:
    "border border-white/[0.07] bg-surface-2/80 text-ink/85 hover:border-white/15 hover:bg-surface-2",
  danger:
    "border border-red-400/25 bg-red-400/10 text-red-200 hover:bg-red-400/15",
};

const SIZES = {
  default: "h-11 px-5 text-[13px]",
  sm: "h-9 px-4 text-[12px]",
  lg: "h-[52px] px-7 text-[14px]",
  icon: "size-10",
  "icon-sm": "size-8",
};

export function buttonVariants({ variant = "default", size = "default", className } = {}) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] whitespace-nowrap outline-none transition-[color,background-color,border-color,box-shadow,transform] duration-300 focus-visible:ring-2 focus-visible:ring-lime/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

export function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
