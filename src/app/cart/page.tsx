"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { rupiah } from "@/lib/format";
import { calcTotals, FREE_SHIP_MIN, VOUCHER_CODE } from "@/lib/checkout";
import { PlusIcon, MinusIcon, TrashIcon, CartIcon, TruckIcon, CheckIcon, LockIcon } from "@/components/icons";

export default function CartPage() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const [voucher, setVoucher] = useState("");
  const [applied, setApplied] = useState(false);

  const { discount, shipping, total } = calcTotals(subtotal, applied);
  const toFreeShip = Math.max(0, FREE_SHIP_MIN - subtotal);

  if (items.length === 0) {
    return (
      <div className="container-px py-20">
        <div className="mx-auto grid max-w-md place-items-center rounded-2xl border border-dashed border-neutral-200 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-500">
            <CartIcon width={30} height={30} />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">
            Keranjang masih kosong
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Yuk isi dengan produk favoritmu.
          </p>
          <Link href="/products" className="btn-primary mt-6">
            Mulai Belanja
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-px py-8">
      <h1 className="font-display text-3xl font-bold text-ink">Keranjang Belanja</h1>
      <p className="mt-1 text-sm text-neutral-500">{items.length} produk di keranjang</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {subtotal < FREE_SHIP_MIN && (
            <div className="rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-800">
              <span className="inline-flex items-center gap-1.5">
                <TruckIcon width={16} height={16} /> Belanja <strong>{rupiah(toFreeShip)}</strong> lagi untuk dapat{" "}
                <strong>gratis ongkir!</strong>
              </span>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-100">
                <div
                  className="h-full rounded-full bg-brand-500 transition-all"
                  style={{ width: `${Math.min(100, (subtotal / FREE_SHIP_MIN) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-2xl border border-neutral-100 bg-white p-4 shadow-card"
            >
              <Link
                href={`/products/${item.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-50"
              >
                {item.image_url && (
                  <Image src={item.image_url} alt={item.name} fill sizes="96px" className="object-cover" />
                )}
              </Link>
              <div className="flex flex-1 flex-col">
                <Link
                  href={`/products/${item.slug}`}
                  className="line-clamp-2 text-sm font-semibold text-ink hover:text-brand-700"
                >
                  {item.name}
                </Link>
                <span className="text-sm font-bold text-brand-700">
                  {rupiah(item.price)} <span className="text-xs font-normal text-neutral-400">/ {item.unit}</span>
                </span>

                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="inline-flex items-center rounded-full border border-neutral-200">
                    <button
                      onClick={() => setQty(item.id, item.qty - 1)}
                      className="grid h-8 w-8 place-items-center text-neutral-600 hover:text-brand-700"
                      aria-label="Kurangi"
                    >
                      <MinusIcon />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                    <button
                      onClick={() => setQty(item.id, item.qty + 1)}
                      className="grid h-8 w-8 place-items-center text-neutral-600 hover:text-brand-700"
                      aria-label="Tambah"
                    >
                      <PlusIcon />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-ink">
                      {rupiah(item.price * item.qty)}
                    </span>
                    <button
                      onClick={() => remove(item.id)}
                      className="text-neutral-400 hover:text-rose-500"
                      aria-label="Hapus"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between pt-2">
            <Link href="/products" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
              ← Lanjut belanja
            </Link>
            <button onClick={clear} className="text-sm text-neutral-400 hover:text-rose-500">
              Kosongkan keranjang
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-neutral-100 bg-white p-6 shadow-card lg:sticky lg:top-28">
          <h2 className="font-display text-lg font-bold text-ink">Ringkasan Belanja</h2>

          <div className="mt-4 flex gap-2">
            <input
              value={voucher}
              onChange={(e) => setVoucher(e.target.value)}
              placeholder="Kode voucher (coba: RASA10)"
              className="w-full rounded-full border border-neutral-200 px-4 py-2 text-sm outline-none focus:border-brand-400"
            />
            <button
              onClick={() => setApplied(voucher.trim().toUpperCase() === VOUCHER_CODE)}
              className="btn-ghost px-4 py-2"
            >
              Pakai
            </button>
          </div>
          {applied && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-green-600">
              <CheckIcon width={14} height={14} /> Voucher RASA10 diterapkan — diskon 10%
            </p>
          )}

          <dl className="mt-5 space-y-3 text-sm">
            <Row label="Subtotal" value={rupiah(subtotal)} />
            {discount > 0 && <Row label="Diskon (10%)" value={`- ${rupiah(discount)}`} accent="green" />}
            <Row
              label="Ongkir"
              value={shipping === 0 ? "GRATIS" : rupiah(shipping)}
              accent={shipping === 0 ? "green" : undefined}
            />
            <div className="border-t border-neutral-100 pt-3">
              <Row label="Total" value={rupiah(total)} bold />
            </div>
          </dl>

          <Link href="/checkout" className="btn-primary mt-6 w-full py-3">
            Lanjut ke Pembayaran
          </Link>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-neutral-400">
            <LockIcon width={13} height={13} /> Transaksi aman &amp; terenkripsi
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  bold,
  accent,
}: {
  label: string;
  value: string;
  bold?: boolean;
  accent?: "green";
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className={bold ? "font-bold text-ink" : "text-neutral-500"}>{label}</dt>
      <dd
        className={`${bold ? "font-display text-lg font-bold text-brand-700" : "font-semibold"} ${
          accent === "green" ? "text-green-600" : "text-ink"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
