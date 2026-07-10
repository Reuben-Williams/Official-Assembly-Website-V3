import Image from "next/image";

import { assetPath } from "@/lib/assets";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function SmartImage({ src, alt, className, priority = false, sizes = "100vw" }: SmartImageProps) {
  return (
    <Image
      src={assetPath(src)}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      unoptimized
    />
  );
}
