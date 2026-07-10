import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const className = variant === "secondary" ? "button-secondary" : variant === "outline" ? "button-outline" : "button";

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
