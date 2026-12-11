import { PackagePlus } from "lucide-react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button-styles";

export function RestockLink({ productId, productName }: { productId: string; productName: string }) {
  return (
    <Link
      href={`/productos/${productId}#stock`}
      aria-label={`Reponer ${productName}`}
      className={buttonClasses("secondary", "h-8 px-3 text-xs")}
    >
      <PackagePlus aria-hidden />
      Reponer
    </Link>
  );
}
