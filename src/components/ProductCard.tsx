import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { rupiah, discountPct } from "@/lib/format";
import StarRating from "./StarRating";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  const off = discountPct(product.price, product.original_price);

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-neutral-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-cardhover sm:rounded-2xl">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-neutral-50"
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width:768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-neutral-300">No image</div>
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
          {off && (
            <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white sm:px-2.5 sm:py-1 sm:text-[11px]">
              -{off}%
            </span>
          )}
          {product.badge && (
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold text-white sm:px-2.5 sm:py-1 sm:text-[11px]">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {product.brand && (
          <span className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-brand-600 sm:text-[11px]">
            {product.brand}
          </span>
        )}
        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 min-h-[2.35rem] text-[13px] font-semibold leading-snug text-ink hover:text-brand-700 sm:text-sm"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 sm:mt-2">
          <StarRating rating={product.rating} count={product.review_count} />
        </div>

        <div className="mt-auto pt-2.5 sm:pt-3">
          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:gap-2">
            <span className="font-display text-[15px] font-bold text-ink sm:text-lg">
              {rupiah(product.price)}
            </span>
            {product.original_price && (
              <span className="text-[11px] text-neutral-400 line-through sm:text-xs">
                {rupiah(product.original_price)}
              </span>
            )}
          </div>
          <span className="text-[11px] text-neutral-400">/ {product.unit}</span>

          <div className="mt-3">
            <AddToCartButton product={product} full />
          </div>
        </div>
      </div>
    </div>
  );
}
