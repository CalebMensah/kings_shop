"use client";

import Link from "next/link";
import Image from "next/image";
import { HiOutlineCheckCircle, HiOutlineClock } from "react-icons/hi";
import {
  firstSpecImage,
  hasStock,
  priceRange,
  type SpecImageSource,
  type VariantPriceSource,
} from "@/lib/specs";
import { discountedPrice } from "@/lib/discount";
import { useDiscount } from "@/components/storefront/DiscountProvider";

type Product = {
  slug: string;
  name: string;
  price: number;
  track_stock?: boolean;
  stock_quantity?: number;
  product_images: { image_url: string; sort_order: number }[];
  product_specs?: SpecImageSource[];
  product_variants?: VariantPriceSource[];
};

export function ProductCard({ product }: { product: Product }) {
  const discount = useDiscount();
  const percent = discount?.percent ?? 0;
  const onSale = percent > 0;

  const productImage = [...(product.product_images ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0];
  const displayImage = productImage?.image_url ?? firstSpecImage(product.product_specs);
  const { min, hasRange } = priceRange(product.price, product.product_variants);
  const inStock = hasStock(product);

  const regular = Number(min);
  const sale = onSale ? discountedPrice(regular, percent) : regular;

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-square bg-white border border-navy-100 overflow-hidden">
        {displayImage ? (
          <Image
            src={displayImage}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full bg-navy-50" />
        )}
        {inStock ? (
          <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[11px] px-2 py-1 rounded flex items-center gap-1">
            <HiOutlineCheckCircle className="w-3.5 h-3.5" />
            In stock
          </span>
        ) : (
          <span className="absolute top-2 left-2 bg-turquoise-dark text-white text-[11px] px-2 py-1 rounded flex items-center gap-1">
            <HiOutlineClock className="w-3.5 h-3.5" />
            Preorder
          </span>
        )}
      </div>
      <div className="mt-2">
        <p className="text-sm text-navy-900 leading-snug">{product.name}</p>
        <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5 text-sm text-navy-500">
          {hasRange && <span className="text-xs text-navy-400">from</span>}
          <span className={onSale ? "font-medium text-navy-900" : undefined}>GH₵{sale}</span>
          {onSale && (
            <del className="text-xs text-navy-400">
              <span className="sr-only">Original price </span>GH₵{regular}
            </del>
          )}
        </p>
      </div>
    </Link>
  );
}
