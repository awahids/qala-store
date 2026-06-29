import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import CategoryStrip from "@/components/CategoryStrip";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/queries";

export const revalidate = 60;

export default async function HomePage() {
  const [categories, promo, bestsellers, latest] = await Promise.all([
    getCategories(),
    getProducts({ promo: true, limit: 5 }),
    getProducts({ sort: "rating", limit: 10 }),
    getProducts({ sort: "latest", limit: 10 }),
  ]);

  return (
    <>
      <HeroSlider />
      <CategoryStrip categories={categories} />

      {promo.length > 0 && (
        <section className="container-px mt-10 sm:mt-16">
          <SectionHeader
            title="Promo Spesial Hari Ini"
            subtitle="Penawaran terbatas — selagi stok masih ada"
            href="/products?promo=1"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {promo.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Promo banner split */}
      <section className="container-px mt-10 sm:mt-16">
        <div className="grid gap-4 md:grid-cols-2">
          <PromoBanner
            tone="dark"
            tag="Bundle Hemat"
            title="Paket Starter Kafe"
            desc="Sirup + bubuk + topping, hemat hingga 20%."
            href="/products?category=syrup"
          />
          <PromoBanner
            tone="light"
            tag="Biji Kopi Segar"
            title="Roast to Order"
            desc="Arabika & house blend, sangrai sesuai pesanan."
            href="/products?category=coffee"
          />
        </div>
      </section>

      <section className="container-px mt-10 sm:mt-16">
        <SectionHeader
          title="Paling Laris"
          subtitle="Produk favorit pelanggan kafe & restoran"
          href="/products?sort=rating"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {bestsellers.slice(0, 5).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="container-px mt-10 sm:mt-16">
        <SectionHeader
          title="Produk Terbaru"
          subtitle="Baru masuk ke etalase Qala Store"
          href="/products"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {latest.slice(0, 10).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}

function PromoBanner({
  tone,
  tag,
  title,
  desc,
  href,
}: {
  tone: "dark" | "light";
  tag: string;
  title: string;
  desc: string;
  href: string;
}) {
  const dark = tone === "dark";
  return (
    <Link
      href={href}
      className={`group relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-xl p-5 sm:rounded-2xl sm:p-8 ${
        dark ? "bg-ink text-white" : "bg-brand-50 text-ink"
      }`}
    >
      <div>
        <span
          className={`text-xs font-semibold uppercase tracking-wide ${
            dark ? "text-brand-200" : "text-brand-600"
          }`}
        >
          {tag}
        </span>
        <h3 className="mt-1.5 font-display text-xl font-bold leading-tight sm:mt-2 sm:text-2xl">{title}</h3>
        <p className={`mt-1 text-xs leading-relaxed sm:text-sm ${dark ? "text-white/70" : "text-neutral-600"}`}>
          {desc}
        </p>
      </div>
      <span
        className={`mt-5 inline-flex w-fit items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold transition sm:mt-6 sm:px-4 sm:text-sm ${
          dark ? "bg-white text-ink" : "bg-brand-600 text-white"
        } group-hover:gap-2`}
      >
        Belanja →
      </span>
    </Link>
  );
}
