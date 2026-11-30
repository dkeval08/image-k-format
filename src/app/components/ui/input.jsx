import { cn } from "@/app/lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-white/10 bg-black/25 px-3.5 text-[13px] text-ink outline-none transition-[border-color,box-shadow,background-color] placeholder:text-white/25 hover:border-white/20 focus:border-lime/45 focus:bg-black/35 focus:shadow-[0_0_0_3px_rgba(215,255,95,0.08)]",
        className,
      )}
      {...props}
    />
  );
}
