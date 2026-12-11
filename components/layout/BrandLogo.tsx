import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  className?: string;
}

export function BrandLogo({ href = "/espacios", className = "" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label="Deseado, elegir espacio de trabajo"
      className={`relative block shrink-0 overflow-hidden rounded-lg bg-coral shadow-control ${className}`}
    >
      <Image src="/logo-deseado.jpg" alt="" fill sizes="160px" priority className="object-cover" />
    </Link>
  );
}
