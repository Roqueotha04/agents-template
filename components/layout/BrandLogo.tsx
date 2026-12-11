import Image from "next/image";
import Link from "next/link";
import { BRAND_LOGO_SRC, BRAND_NAME } from "@/lib/brand";

interface BrandLogoProps {
  href?: string;
  className?: string;
}

export function BrandLogo({ href = "/espacios", className = "" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${BRAND_NAME}, elegir espacio de trabajo`}
      className={`flex shrink-0 items-center gap-2.5 rounded-lg ${className}`}
    >
      <span className="relative size-9 shrink-0 overflow-hidden rounded-lg bg-ink shadow-control">
        <Image src={BRAND_LOGO_SRC} alt="" fill sizes="36px" priority className="object-contain p-1.5" />
      </span>
      <span aria-hidden className="text-[0.9375rem] font-semibold tracking-tight text-ink max-[380px]:hidden">
        {BRAND_NAME}
      </span>
    </Link>
  );
}
