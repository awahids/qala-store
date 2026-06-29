"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { rupiah } from "@/lib/format";
import { buildWhatsappUrl, getLastOrder, type Order } from "@/lib/checkout";
import { CheckCircleIcon, ChatIcon, BoxOpenIcon } from "@/components/icons";

export default function CheckoutSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOrder(getLastOrder());
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="container-px py-20" />;
  }

  if (!order) {
    return (
      <div className="container-px py-20">
        <div className="mx-auto grid max-w-md place-items-center rounded-2xl border border-dashed border-neutral-200 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-neutral-100 text-neutral-400">
            <BoxOpenIcon />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">
            Belum ada pesanan
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Yuk mulai belanja dulu.
          </p>
          <Link href="/products" className="btn-primary mt-6">
            Mulai Belanja
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-px py-10 sm:py-14">
      <div className="mx-auto max-w-xl">
        <div className="grid place-items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-600 [&>svg]:h-9 [&>svg]:w-9">
            <CheckCircleIcon />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
            Pesanan diterima!
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Terima kasih. Lanjutkan ke WhatsApp untuk konfirmasi pembayaran &amp;
            pengiriman dengan tim kami.
          </p>
          <span className="mt-4 rounded-full bg-brand-50 px-4 py-1.5 font-mono text-sm font-semibold text-brand-700">
            {order.number}
          </span>
        </div>

        <a
          href={buildWhatsappUrl(order)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-7 w-full py-3.5"
        >
          <ChatIcon width={18} height={18} /> Lanjutkan ke WhatsApp
        </a>

        <div className="mt-6 rounded-2xl border border-neutral-100 bg-white p-5 shadow-card sm:p-6">
          <h2 className="font-display text-base font-bold text-ink">Ringkasan Pesanan</h2>
          <ul className="mt-3 divide-y divide-neutral-100">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                <span className="min-w-0 truncate text-sm text-neutral-700">
                  <span className="text-neutral-400">{item.qty}×</span> {item.name}
                </span>
                <span className="shrink-0 text-sm font-semibold text-ink">
                  {rupiah(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-3 space-y-2 border-t border-neutral-100 pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-neutral-500">Subtotal</dt>
              <dd className="font-semibold text-ink">{rupiah(order.subtotal)}</dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between">
                <dt className="text-neutral-500">Diskon ({order.voucher})</dt>
                <dd className="font-semibold text-green-600">- {rupiah(order.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-neutral-500">Ongkir</dt>
              <dd className={`font-semibold ${order.shipping === 0 ? "text-green-600" : "text-ink"}`}>
                {order.shipping === 0 ? "GRATIS" : rupiah(order.shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-neutral-100 pt-2">
              <dt className="font-bold text-ink">Total</dt>
              <dd className="font-display text-lg font-bold text-brand-700">
                {rupiah(order.total)}
              </dd>
            </div>
          </dl>

          <div className="mt-4 border-t border-neutral-100 pt-4 text-sm text-neutral-600">
            <p className="font-semibold text-ink">Dikirim ke</p>
            <p className="mt-1">{order.customer.name} · {order.customer.phone}</p>
            <p>{order.customer.address}, {order.customer.city}</p>
            {order.customer.notes && (
              <p className="mt-1 text-neutral-500">Catatan: {order.customer.notes}</p>
            )}
          </div>
        </div>

        <Link
          href="/products"
          className="mt-6 block text-center text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          Lanjut belanja →
        </Link>
      </div>
    </div>
  );
}
