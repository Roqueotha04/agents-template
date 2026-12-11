import { Package } from "lucide-react";
import Image from "next/image";

type ThumbnailSize = "sm" | "md";

const sizeClasses: Record<ThumbnailSize, { frame: string; icon: string; pixels: string }> = {
  sm: { frame: "size-11", icon: "size-5", pixels: "44px" },
  md: { frame: "size-20", icon: "size-7", pixels: "80px" },
};

interface ProductThumbnailProps {
  imageUrl: string | null;
  name: string;
  size?: ThumbnailSize;
}

export function ProductThumbnail({ imageUrl, name, size = "md" }: ProductThumbnailProps) {
  const classes = sizeClasses[size];

  if (!imageUrl) {
    return (
      <div className={`grid shrink-0 place-items-center rounded-control bg-muted text-ink-faint ${classes.frame}`}>
        <Package aria-hidden className={classes.icon} strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className={`img-shimmer relative shrink-0 overflow-hidden rounded-control ${classes.frame}`}>
      <Image src={imageUrl} alt={name} fill sizes={classes.pixels} className="object-cover" />
    </div>
  );
}
