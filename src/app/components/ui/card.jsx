import { cn } from "@/app/lib/utils";

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "relative rounded-[26px] border border-line bg-surface/85 text-ink shadow-[0_30px_90px_-55px_rgba(0,0,0,0.95)] backdrop-blur-xl",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col gap-2 p-6", className)} {...props} />;
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn(
        "text-[15px] font-semibold tracking-[-0.02em] text-ink",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <p
      className={cn("text-[12.5px] leading-relaxed text-muted", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return (
    <div className={cn("flex items-center gap-3 p-6 pt-0", className)} {...props} />
  );
}
