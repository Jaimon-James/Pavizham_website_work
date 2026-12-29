import Image from "next/image";
import { brandLogo } from "@/lib/brand";

// The official logo: the leaf as an image, with the tagline and TM laid over
// it as a mask filled with the current text colour (see lib/brand.ts).
// Decorative here: the link or text around it carries the name.
export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`pv-brand ${className}`} aria-hidden="true">
      <Image
        src={brandLogo.leaf}
        alt=""
        width={brandLogo.width}
        height={brandLogo.height}
        loading="eager"
        unoptimized
        className="pv-brand-leaf"
      />
      <span className="pv-brand-tag" />
    </span>
  );
}
