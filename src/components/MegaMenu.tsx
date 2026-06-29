"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Category, Product } from "@/lib/types";
import { CategoryIcon, ChevronRight } from "./icons";
import { rupiah } from "@/lib/format";

export default function MegaMenu({
  categories,
  brands,
  featured,
}: {
  categories: Category[];
  brands: string[];
  featured: Product[];
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(
    categories[0]?.slug ?? null
  );
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // close after navigating
  useEffect(() => setOpen(false), [pathname]);

  // close on click-outside / Escape (for click + keyboard + touch users)
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeCat = categories.find((c) => c.slug === active) ?? categories[0];
  const categoryProducts = activeCat
    ? featured.filter((p) => p.category_id === activeCat.id)
    : [];
  const activeProducts = (categoryProducts.length > 0 ? categoryProducts : featured).slice(0, 4);

  return (
    <div
      ref={ref}
      className="static"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 font-medium transition ${
          open
            ? "bg-brand-50 text-brand-700"
            : "text-neutral-600 hover:bg-brand-50 hover:text-brand-700"
        }`}
      >
        Kategori
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`transition ${open ? "rotate-180" : ""}`}><path d="m6 9 6 6 6-6" /></svg>
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 pt-2">
          <div>
            <div className="grid grid-cols-[230px_1fr] overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-cardhover">
              {/* Left: category list */}
              <div className="border-r border-neutral-100 bg-neutral-50/60 p-2">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/products?category=${c.slug}`}
                    onMouseEnter={() => setActive(c.slug)}
                    className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm transition ${
                      active === c.slug
                        ? "bg-white font-semibold text-brand-700 shadow-card"
                        : "text-neutral-600 hover:text-brand-700"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <CategoryIcon slug={c.slug} width={18} height={18} />
                      {c.name}
                    </span>
                    <ChevronRight className="text-neutral-300" />
                  </Link>
                ))}
              </div>

              {/* Right: brands + featured products */}
              <div className="grid grid-cols-[200px_1fr] gap-6 p-6">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wide text-neutral-400">
                      Brand Paling Top
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {brands.map((b) => (
                      <li key={b}>
                        <Link
                          href={`/products?brand=${encodeURIComponent(b)}`}
                          className="block rounded-md px-2 py-1.5 text-sm text-neutral-600 transition hover:bg-brand-50 hover:text-brand-700"
                        >
                          {b}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/products?category=${activeCat?.slug ?? ""}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Belanja {activeCat?.name} <ChevronRight />
                  </Link>
                </div>

                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wide text-neutral-400">
                      Produk Pilihan {activeCat?.name}
                    </span>
                    <Link href="/products" className="text-xs font-semibold text-brand-600 hover:text-brand-700">
                      Belanja semua
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {activeProducts.map((p) => (
                      <Link key={p.id} href={`/products/${p.slug}`} className="group">
                        <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                          {p.image_url && (
                            <Image
                              src={p.image_url}
                              alt={p.name}
                              fill
                              sizes="120px"
                              className="object-cover transition group-hover:scale-105"
                            />
                          )}
                        </div>
                        <p className="mt-1.5 line-clamp-1 text-xs font-medium text-neutral-700">
                          {p.name}
                        </p>
                        <p className="text-xs font-bold text-brand-700">{rupiah(p.price)}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
