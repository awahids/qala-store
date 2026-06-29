"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import type { Category } from "@/lib/types";
import { CategoryIcon, GridIcon, CloseIcon, ChevronRight } from "./icons";

export default function MobileCategoryMenu({
  categories,
  brands,
}: {
  categories: Category[];
  brands: string[];
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);
  // close after navigating to a new route
  useEffect(() => setOpen(false), [pathname]);

  // lock background scroll + close on Escape while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-600 px-3.5 py-1.5 text-xs font-semibold text-white transition active:scale-95"
      >
        <GridIcon width={15} height={15} /> Kategori
      </button>

      {mounted &&
        open &&
        createPortal(
          <div className="fixed inset-0 z-[100] lg:hidden">
            <button
              type="button"
              aria-label="Tutup menu kategori"
              onClick={() => setOpen(false)}
              className="animate-fade-in absolute inset-0 bg-ink/40 backdrop-blur-sm"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Kategori produk"
              className="animate-sheet-up absolute inset-x-0 bottom-0 max-h-[82vh] overflow-y-auto rounded-t-3xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-cardhover"
            >
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-neutral-200" />
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-ink">Kategori</h3>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup"
                  className="grid h-9 w-9 place-items-center rounded-full text-neutral-500 transition hover:bg-neutral-100"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/products?category=${c.slug}`}
                    className="flex items-center gap-2.5 rounded-xl border border-neutral-100 bg-white px-3 py-2.5 transition active:scale-[0.98] hover:border-brand-200 hover:bg-brand-50/60"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">
                      <CategoryIcon slug={c.slug} width={20} height={20} />
                    </span>
                    <span className="text-sm font-medium leading-tight text-neutral-700">
                      {c.name}
                    </span>
                  </Link>
                ))}
              </div>

              {brands.length > 0 && (
                <>
                  <h4 className="mb-2 mt-5 text-xs font-bold uppercase tracking-wide text-neutral-500">
                    Brand
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {brands.map((b) => (
                      <Link
                        key={b}
                        href={`/products?brand=${encodeURIComponent(b)}`}
                        className="chip"
                      >
                        {b}
                      </Link>
                    ))}
                  </div>
                </>
              )}

              <Link href="/products" className="btn-primary mt-5 w-full">
                Lihat semua produk <ChevronRight />
              </Link>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
