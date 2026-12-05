import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "./icon";

type Variant = "primary" | "secondary" | "inverse" | "ghost-inverse";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-white hover:bg-forest-deep",
  secondary: "border border-ink/70 text-ink hover:bg-ink hover:text-paper",
  inverse: "bg-paper-raised text-ink hover:bg-white",
  "ghost-inverse": "border border-white/70 text-white hover:bg-white hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
};

/** Pill-shaped link styled as a button (DESIGN.md §5). */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-150 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {arrow && (
        <Icon
          icon={ArrowRight02Icon}
          size={18}
          className="transition-transform duration-150 ease-mela group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}
