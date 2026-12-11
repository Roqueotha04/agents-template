import { Package } from "lucide-react";
import Image from "next/image";

interface ProductThumbnailProps {
  imageUrl: string | null;
  name: string;
}

export function ProductThumbnail({ imageUrl, name }: ProductThumbnailProps) {
  if (!imageUrl) {
    return (
      <div className="grid size-20 shrink-0 place-items-center rounded-control bg-muted text-ink-faint">
        <Package aria-hidden className="size-7" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className="img-shimmer relative size-20 shrink-0 overflow-hidden rounded-control">
      <Image src={imageUrl} alt={name} fill sizes="80px" className="object-cover" />
    </div>
  );
}
