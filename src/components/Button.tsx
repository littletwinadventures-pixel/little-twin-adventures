import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tealsoft-600 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-tealsoft-600 text-white shadow-soft hover:brightness-95",
  secondary: "bg-white text-navyink-900 ring-1 ring-navyink-900/10 shadow-soft hover:bg-cream-100",
  ghost: "bg-transparent text-navyink-900 hover:bg-cream-100"
};

export function Button(props: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  const { className, variant = "primary", ...rest } = props;
  return <button className={[base, variants[variant], className].filter(Boolean).join(" ")} {...rest} />;
}

export function ButtonLink(
  props: ComponentProps<typeof Link> & { variant?: ButtonVariant; className?: string }
) {
  const { className, variant = "primary", ...rest } = props;
  return <Link className={[base, variants[variant], className].filter(Boolean).join(" ")} {...rest} />;
}

