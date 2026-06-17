import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition",
        variant === "primary" && "bg-cyan-400 text-slate-950 hover:bg-cyan-300",
        variant === "secondary" && "border border-slate-300 bg-white text-slate-950 hover:border-cyan-400",
        variant === "ghost" && "text-slate-700 hover:text-cyan-700",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" size={16} />
    </Link>
  );
}
