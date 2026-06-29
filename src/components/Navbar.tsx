"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { CartIcon, UserIcon, SearchIcon, GiftIcon, PhoneIcon } from "./icons";
import MegaMenu from "./MegaMenu";
import MobileCategoryMenu from "./MobileCategoryMenu";
import type { Category, Product } from "@/lib/types";

const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/products", label: "Katalog" },
  { href: "/products?promo=1", label: "Promo" },
  { href: "/products?category=coffee", label: "Biji Kopi" },
  { href: "/products?category=tools", label: "Peralatan" },
];

export default function Navbar({
  categories = [],
  brands = [],
  featured = [],
}: {
  categories?: Category[];
  brands?: string[];
  featured?: Product[];
}) {
  const { count } = useCart();
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState(false);

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ??
    (user?.user_metadata?.name as string | undefined) ??
    user?.email?.split("@")[0];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/products?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/90 backdrop-blur">
      <div className="bg-brand-700 text-brand-50">
        <div className="container-px flex items-center justify-center gap-2 py-2 text-xs font-medium">
          <GiftIcon /> Grand opening! Gratis ongkir min. Rp150rb &amp; diskon s/d 25% untuk semua item
        </div>
      </div>

      <div className="container-px flex items-center gap-4 py-3.5">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 font-display text-lg font-bold text-white">
            Q
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            Qala <span className="text-brand-600">Store</span>
          </span>
        </Link>

        <form
          onSubmit={submit}
          className="ml-2 hidden flex-1 items-center lg:flex"
        >
          <div className="flex w-full items-center rounded-full border border-neutral-200 bg-neutral-50 px-4 focus-within:border-brand-400 focus-within:bg-white">
            <SearchIcon className="text-neutral-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari sirup, kopi, bubuk, peralatan…"
              className="w-full bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-neutral-400"
            />
            <button type="submit" className="btn-primary px-4 py-1.5 text-xs">
              Cari
            </button>
          </div>
        </form>

        <div className="ml-auto hidden items-center gap-1 lg:flex">
          {user ? (
            <div className="relative hidden sm:block">
              <button
                onClick={() => setMenu((v) => !v)}
                onBlur={() => setTimeout(() => setMenu(false), 150)}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-100 text-xs font-bold uppercase text-brand-700">
                  {displayName?.[0] ?? "U"}
                </span>
                <span className="max-w-[120px] truncate">{displayName}</span>
              </button>
              {menu && (
                <div className="absolute right-0 mt-1 w-48 overflow-hidden rounded-xl border border-neutral-100 bg-white py-1 shadow-cardhover">
                  <Link href="/cart" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50">
                    Keranjang Saya
                  </Link>
                  <Link href="/products" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50">
                    Lanjut Belanja
                  </Link>
                  <button
                    onMouseDown={() => signOut()}
                    className="block w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 sm:flex"
            >
              <UserIcon /> Akun
            </Link>
          )}
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
          >
            <span className="relative">
              <CartIcon />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </span>
            <span className="hidden sm:inline">Keranjang</span>
          </Link>
        </div>
      </div>

      <nav className="hidden border-t border-neutral-100 lg:block">
        <div className="container-px relative flex items-center gap-1 py-2 text-sm">
          {categories.length > 0 && (
            <MegaMenu categories={categories} brands={brands} featured={featured} />
          )}
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="rounded-full px-3.5 py-1.5 font-medium text-neutral-600 transition hover:bg-brand-50 hover:text-brand-700"
            >
              {n.label}
            </Link>
          ))}
          <span className="ml-auto flex items-center gap-1.5 text-xs text-neutral-400">
            <PhoneIcon width={14} height={14} /> 0811-8003-357 · Senin–Sabtu 08.00–17.00
          </span>
        </div>
      </nav>

      {/* Mobile: full-width search */}
      <div className="container-px pb-2 lg:hidden">
        <form onSubmit={submit}>
          <div className="flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-4 focus-within:border-brand-400 focus-within:bg-white">
            <SearchIcon className="text-neutral-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari sirup, kopi, bubuk…"
              className="w-full bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-neutral-400"
            />
          </div>
        </form>
      </div>

      {/* Mobile: horizontal quick-link chips */}
      <div className="border-t border-neutral-100 lg:hidden">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 py-2">
          {categories.length > 0 && (
            <MobileCategoryMenu categories={categories} brands={brands} />
          )}
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="whitespace-nowrap rounded-full bg-neutral-100 px-3.5 py-1.5 text-xs font-medium text-neutral-600 transition active:scale-95 hover:bg-brand-50 hover:text-brand-700"
            >
              {n.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
