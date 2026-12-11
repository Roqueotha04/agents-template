import Image from "next/image";
import { BRAND_LOGO_SRC, BRAND_NAME } from "@/lib/brand";

export function BrandBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 bg-ink px-6 ${className}`}>
      <span className="relative size-11 shrink-0">
        <Image src={BRAND_LOGO_SRC} alt="" fill sizes="44px" priority className="object-contain" />
      </span>
      <span className="text-2xl font-semibold tracking-tight text-paper">{BRAND_NAME}</span>
    </div>
  );
}
