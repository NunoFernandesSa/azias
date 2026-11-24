// ---------- React/Next ----------
import Image from "next/image";
import { JSX } from "react";
// ---------- Types ----------
import { SITE_DATA } from "@/src/constants/content/site-data.constants";
import { ProductImageProps } from "@/src/types/shop-props";

/**
 * A component to display a product image.
 * It displays the image and an optional hover effect with a gradient overlay.
 * @param {string} props.image - image URL of the product
 * @param {string} props.alt - alt text of the image
 * @param {boolean} props.isHovered - whether the image is hovered or not
 * @returns {JSX.Element} - the product image component
 */
export default function ProductImage({
  image,
  alt,
  isHovered,
}: ProductImageProps): JSX.Element {
  return (
    <div className="relative h-72 overflow-hidden border border-primary/10 bg-muted/30">
      <Image
        src={image || "/images/logo-ada.jpg"}
        alt={alt || SITE_DATA.pages.shop.productCard.fallbackAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        className={`object-cover transition-transform duration-500 ${
          isHovered ? "scale-110" : "scale-100"
        }`}
      />

      <div
        className={`absolute inset-0 bg-gradient-to-t from-primary/18 to-transparent transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
