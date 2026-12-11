import Link from "next/link";
import type { ReactNode } from "react";

interface TextLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function TextLink({ href, className = "", children }: TextLinkProps) {
  return (
    <Link href={href} className={`text-sm font-medium text-sky underline-offset-4 hover:underline ${className}`}>
      {children}
    </Link>
  );
}
