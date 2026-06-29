"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { rupiah } from "@/lib/format";
import type { Product } from "@/lib/types";
import { CartIcon } from "./icons";

/**
 * Mobile-only sticky buy bar for the product detail page.
 * Slides up once the main buy box (#buybox) scrolls out of view,
 * keeping the primary "add to cart" action reachable on the long page.
 */
export default function StickyBuyBar({ product }: { product: Product }) {
  const { add } = useCart();
  const [show, setShow] = useState(false);
  const [navOffset, setNavOffset] = useState(0);

  useEffect(() => {
    const el = document.getElementById("buybox");
    if (!el) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) =>
      setShow(!entry.isIntersecting)
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // sit directly above the bottom tab bar (whose height includes the safe area)
  useEffect(() => {
    const measure = () =>
      setNavOffset(document.getElementById("bottom-nav")?.offsetHeight ?? 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div
      style={{ bottom: navOffset }}
      className={`fixed inset-x-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur transition-transform duration-300 motion-reduce:transition-none lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex items-center gap-3 px-4 py-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] leading-tight text-neutral-500">
            {product.name}
          </p>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-bold leading-none text-brand-700">
              {rupiah(product.price)}
            </span>
            {product.original_price && (
              <span className="text-xs text-neutral-400 line-through">
                {rupiah(product.original_price)}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            add(
              {
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                unit: product.unit,
                image_url: product.image_url,
              },
              1
            )
          }
          className="btn-primary shrink-0 px-6 py-3"
        >
          <CartIcon width={18} height={18} /> Tambah
        </button>
      </div>
    </div>
  );
}
