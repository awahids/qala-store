"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";
import { CartIcon, PlusIcon, MinusIcon, CheckIcon } from "./icons";

export default function AddToCartButton({
  product,
  withQty = false,
  full = false,
}: {
  product: Product;
  withQty?: boolean;
  full?: boolean;
}) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  function handleAdd() {
    add(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        unit: product.unit,
        image_url: product.image_url,
      },
      qty
    );
    setDone(true);
    setTimeout(() => setDone(false), 1400);
  }

  if (!withQty) {
    return (
      <button
        onClick={handleAdd}
        className={`btn-primary ${
          full ? "min-h-9 w-full px-3 py-2 text-xs sm:min-h-0 sm:px-5 sm:py-2.5 sm:text-sm" : ""
        }`}
      >
        {done ? <CheckIcon width={16} height={16} /> : <CartIcon width={16} height={16} />}
        {done ? "Ditambahkan" : "Keranjang"}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
      <div className="inline-flex h-10 items-center justify-center rounded-full border border-neutral-200 bg-white sm:h-auto">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="grid h-10 w-10 place-items-center text-neutral-600 hover:text-brand-700"
          aria-label="Kurangi"
        >
          <MinusIcon />
        </button>
        <span className="w-10 text-center text-sm font-semibold">{qty}</span>
        <button
          onClick={() => setQty((q) => q + 1)}
          className="grid h-10 w-10 place-items-center text-neutral-600 hover:text-brand-700"
          aria-label="Tambah"
        >
          <PlusIcon />
        </button>
      </div>
      <button onClick={handleAdd} className="btn-primary min-h-10 flex-1 py-2.5 text-xs sm:py-3 sm:text-sm">
        {done ? <CheckIcon width={18} height={18} /> : <CartIcon width={18} height={18} />}
        {done ? "Ditambahkan ke keranjang" : "Tambah ke Keranjang"}
      </button>
    </div>
  );
}
