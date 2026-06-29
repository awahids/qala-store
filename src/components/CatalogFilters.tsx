"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Category } from "@/lib/types";
import { CategoryIcon, ChevronDown, CheckIcon } from "./icons";

const SORTS: [string, string][] = [
  ["latest", "Terbaru"],
  ["price_low", "Harga Terendah"],
  ["price_high", "Harga Tertinggi"],
  ["rating", "Rating Tertinggi"],
  ["name", "Nama A–Z"],
];

export default function CatalogFilters({
  categories,
  brands,
  active,
}: {
  categories: Category[];
  brands: string[];
  active: { category?: string; brand?: string; sort?: string; q?: string };
}) {
  const pathname = usePathname();
  const params = useSearchParams();

  function buildHref(patch: Record<string, string | undefined>) {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    const qs = next.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  const allCatActive = !active.category
    ? "border-brand-500 bg-brand-50 text-brand-700"
    : "border-neutral-200 bg-white text-neutral-600 hover:border-brand-300 hover:text-brand-700";

  return (
    <>
      {/* Mobile: compact horizontal filter rails — keeps products in view */}
      <div className="min-w-0 space-y-3 lg:hidden">
        <FilterRail label="Kategori">
          <Link
            href={buildHref({ category: undefined })}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition active:scale-95 ${allCatActive}`}
          >
            Semua
          </Link>
          {categories.map((c) => {
            const on = active.category === c.slug;
            return (
              <Link
                key={c.id}
                href={buildHref({ category: c.slug })}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-medium transition active:scale-95 ${
                  on
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                <CategoryIcon slug={c.slug} width={16} height={16} />
                {c.name}
              </Link>
            );
          })}
        </FilterRail>

        <FilterRail label="Brand">
          <Link
            href={buildHref({ brand: undefined })}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition active:scale-95 ${
              !active.brand
                ? "border-brand-500 bg-brand-50 text-brand-700"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-brand-300 hover:text-brand-700"
            }`}
          >
            Semua
          </Link>
          {brands.map((b) => (
            <Link
              key={b}
              href={buildHref({ brand: b })}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition active:scale-95 ${
                active.brand === b
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-neutral-200 bg-white text-neutral-600 hover:border-brand-300 hover:text-brand-700"
              }`}
            >
              {b}
            </Link>
          ))}
        </FilterRail>
      </div>

      {/* Desktop: vertical sidebar */}
      <aside className="hidden space-y-7 lg:block">
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-neutral-500">
            Kategori
          </h3>
          <ul className="space-y-1">
            <li>
              <Link
                href={buildHref({ category: undefined })}
                className={`block rounded-lg px-3 py-2 text-sm ${
                  !active.category
                    ? "bg-brand-50 font-semibold text-brand-700"
                    : "text-neutral-600 hover:bg-neutral-50"
                }`}
              >
                Semua Produk
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={buildHref({ category: c.slug })}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${
                    active.category === c.slug
                      ? "bg-brand-50 font-semibold text-brand-700"
                      : "text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  <CategoryIcon slug={c.slug} width={18} height={18} /> {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-neutral-500">
            Brand
          </h3>
          <div className="flex flex-wrap gap-2">
            <Link
              href={buildHref({ brand: undefined })}
              className={`chip ${!active.brand ? "chip-active" : ""}`}
            >
              Semua
            </Link>
            {brands.map((b) => (
              <Link
                key={b}
                href={buildHref({ brand: b })}
                className={`chip ${active.brand === b ? "chip-active" : ""}`}
              >
                {b}
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

/** Horizontal scroll rail that bleeds to the screen edges on mobile. */
function FilterRail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-neutral-500">
        {label}
      </h3>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {children}
      </div>
    </div>
  );
}

/** Styled sort dropdown — replaces the native <select> and its dark popup. */
export function SortDropdown({ active }: { active?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = SORTS.find(([v]) => v === (active ?? "latest")) ?? SORTS[0];

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function change(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value === "latest") next.delete("sort");
    else next.set("sort", value);
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center justify-between gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:border-brand-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
      >
        <span className="truncate">{current[1]}</span>
        <ChevronDown
          width={16}
          height={16}
          className={`shrink-0 text-neutral-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 z-30 mt-2 w-56 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-neutral-100 bg-white p-1 shadow-cardhover sm:left-auto sm:right-0"
        >
          {SORTS.map(([v, l]) => {
            const on = v === current[0];
            return (
              <li key={v}>
                <button
                  type="button"
                  role="option"
                  aria-selected={on}
                  onClick={() => change(v)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    on
                      ? "bg-brand-50 font-semibold text-brand-700"
                      : "text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  {l}
                  {on && <CheckIcon width={16} height={16} className="text-brand-600" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
