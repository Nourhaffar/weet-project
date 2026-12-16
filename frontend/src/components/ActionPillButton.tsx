import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ActionPillButtonProps {
  href?: string;
  label: string;
  variant?: "accent" | "olive" | "dark" | "outline";
  indicator?: "dot" | "arrow";
  className?: string;
}

export function ActionPillButton({
  href = "#contact",
  label,
  variant = "accent",
  indicator = "dot",
  className = "",
}: ActionPillButtonProps) {
  const variantClasses = {
    accent:
      "bg-[#e6e18b] text-[#1a2418] hover:bg-[#ded874] border border-transparent",
    olive:
      "bg-[#7b8468] text-white hover:bg-[#6a7358] border border-transparent",
    dark: "bg-[#1b3318] text-white hover:bg-[#244220] border border-transparent",
    outline:
      "bg-transparent text-[#1a2418] border border-[#1a2418]/25 hover:bg-[#efefe9]",
  }[variant];

  const dotColor = variant === "accent" ? "bg-[#1a2418]" : "bg-[#e6e18b]";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318] ${variantClasses} ${className}`}
    >
      {indicator === "dot" && (
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
        />
      )}
      <span>{label}</span>
      {indicator === "arrow" && (
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </Link>
  );
}
