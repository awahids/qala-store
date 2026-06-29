"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { HomeIcon, GridIcon, CartIcon, UserIcon } from "./icons";

export default function BottomNav() {
  const pathname = usePathname();
  const { count } = useCart();
  const { user } = useAuth();

  const items = [
    { href: "/", label: "Beranda", icon: HomeIcon, match: (p: string) => p === "/" },
    {
      href: "/products",
      label: "Katalog",
      icon: GridIcon,
      match: (p: string) => p.startsWith("/products"),
    },
    {
      href: "/cart",
      label: "Keranjang",
      icon: CartIcon,
      badge: count,
      match: (p: string) => p.startsWith("/cart"),
    },
    {
      href: "/login",
      label: user ? "Akun" : "Masuk",
      icon: UserIcon,
      match: (p: string) => p.startsWith("/login"),
    },
  ];

  return (
    <nav id="bottom-nav" className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/95 backdrop-blur lg:hidden">
      <div
        className="mx-auto grid max-w-md grid-cols-4"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {items.map((it) => {
          const active = it.match(pathname);
          const Icon = it.icon;
          return (
            <Link
              key={it.label}
              href={it.href}
              className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition ${
                active ? "text-brand-600" : "text-neutral-400"
              }`}
            >
              <span className="relative">
                <Icon width={23} height={23} />
                {it.badge ? (
                  <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[9px] font-bold text-white">
                    {it.badge}
                  </span>
                ) : null}
              </span>
              {it.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
