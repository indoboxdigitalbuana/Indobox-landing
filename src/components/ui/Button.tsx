import Link from "next/link";
import { type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-indobox-gold text-indobox-black hover:bg-indobox-gold-hover font-semibold",
  secondary:
    "bg-indobox-navy text-white hover:bg-indobox-navy-light font-semibold",
  outline:
    "border border-indobox-gold/50 text-indobox-gold hover:bg-indobox-gold/10",
  ghost: "text-white/80 hover:text-white hover:bg-white/5",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  disabled?: boolean;
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  external,
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm transition-colors duration-200";
  const classes = `${base} ${variants[variant]} ${disabled ? "pointer-events-none opacity-50 cursor-not-allowed" : ""} ${className}`;

  if (!href || disabled) {
    return <span className={classes}>{children}</span>;
  }

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
