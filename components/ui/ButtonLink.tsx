import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-wine text-cream hover:bg-velvet",
  outline: "border border-wine text-wine hover:bg-wine hover:text-cream",
  light: "bg-cream text-velvet hover:bg-peach",
} as const;

export const buttonClass = (variant: keyof typeof variants = "primary") =>
  `group inline-flex min-h-12 items-center justify-center gap-3 rounded-pill px-7 py-3 text-small font-semibold tracking-wide transition-[color,background-color,border-color,transform,scale] duration-(--dur-fast) ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]}`;

export function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-1">
      →
    </span>
  );
}

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof variants; arrow?: boolean };

export function ButtonLink({ variant = "primary", arrow = true, className = "", children, ...rest }: Props) {
  return (
    <Link className={`${buttonClass(variant)} ${className}`} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}
