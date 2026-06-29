"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircleIcon, CloseIcon, ChevronRight } from "./icons";

export type CartToastData = {
  key: number;
  name: string;
  image_url?: string | null;
  qty: number;
};

export default function CartToast({
  toast,
  onClose,
}: {
  toast: CartToastData | null;
  onClose: () => void;
}) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-4 bottom-[88px] z-[90] mx-auto max-w-sm sm:inset-x-auto sm:right-6 sm:bottom-6 lg:bottom-6"
    >
      <div
        key={toast.key}
        className="animate-toast-in flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white p-3 shadow-cardhover"
      >
        <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-neutral-50">
          {toast.image_url ? (
            <Image src={toast.image_url} alt="" fill sizes="48px" className="object-cover" />
          ) : (
            <CheckCircleIcon className="text-brand-600" />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-xs font-semibold text-green-600">
            <CheckCircleIcon width={14} height={14} /> Ditambahkan ke keranjang
          </p>
          <p className="truncate text-sm font-medium text-ink">
            {toast.qty > 1 && <span className="text-neutral-500">{toast.qty}× </span>}
            {toast.name}
          </p>
        </div>

        <Link
          href="/cart"
          className="flex shrink-0 items-center gap-0.5 rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700"
        >
          Lihat <ChevronRight width={14} height={14} />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup notifikasi"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-600"
        >
          <CloseIcon width={16} height={16} />
        </button>
      </div>
    </div>
  );
}
