import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import CatalogFilters, { SortDropdown } from "@/components/CatalogFilters";
import { SearchIcon } from "@/components/icons";
import { getCategories, getProducts, getBrands } from "@/lib/queries";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 300;

type SP = {
  category?: string;
  brand?: string;
  sort?: string;
  q?: string;
  promo?: string;
};

function productsCanonical(searchParams: SP): string {
  const params = new URLSearchParams();
  if (searchParams.category) params.set("category", searchParams.category);
  if (searchParams.brand) params.set("brand", searchParams.brand);
  if (searchParams.promo === "1") params.set("promo", "1");
  if (searchParams.q?.trim()) params.set("q", searchParams.q.trim());

  const query = params.toString();
  return `/products${query ? `?${query}` : ""}`;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SP;
}): Promise<Metadata> {
  const categories = await getCategories();
  const activeCat = categories.find((c) => c.slug === searchParams.category);
  const query = searchParams.q?.trim();

  const title = searchParams.promo === "1"
    ? "Promo Bahan Minuman & Peralatan Kafe | Qala Store"
    : activeCat
    ? `${activeCat.name} Premium untuk Kafe & HORECA | Qala Store`
    : searchParams.brand
    ? `${searchParams.brand} untuk Kafe & Restoran | Qala Store`
    : query
    ? `Hasil Pencarian ${query} | Qala Store`
    : "Katalog Bahan Minuman, Kopi & Barista | Qala Store";

  const description = activeCat
    ? `Belanja ${activeCat.name.toLowerCase()} premium untuk kafe, restoran, dan HORECA. Produk original, bergaransi, dan siap kirim ke seluruh Indonesia.`
    : "Belanja sirup premium, bubuk minuman, saus, biji kopi, dan peralatan barista untuk kebutuhan kafe, restoran, dan HORECA.";
  const canonical = productsCanonical(searchParams);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SP;
}) {
  const promo = searchParams.promo === "1";
  const [categories, brands, products] = await Promise.all([
    getCategories(),
    getBrands(),
    getProducts({
      category: searchParams.category,
      brand: searchParams.brand,
      sort: searchParams.sort,
      q: searchParams.q,
      promo,
    }),
  ]);

  const activeCat = categories.find((c) => c.slug === searchParams.category);
  const heading = promo
    ? "Promo Spesial"
    : activeCat
    ? activeCat.name
    : searchParams.q
    ? `Hasil pencarian "${searchParams.q}"`
    : "Semua Produk";

  return (
    <div className="container-px py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Beranda",
                item: absoluteUrl("/"),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Katalog",
                item: absoluteUrl(productsCanonical(searchParams)),
              },
            ],
          }),
        }}
      />
      <nav className="mb-2 flex items-center gap-2 text-xs text-neutral-400">
        <Link href="/" className="hover:text-brand-600">
          Beranda
        </Link>
        <span>/</span>
        <span className="text-neutral-600">Katalog</span>
      </nav>

      <div className="mb-6 flex flex-col gap-3 border-b border-neutral-100 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:pb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">{heading}</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Menampilkan <strong className="text-neutral-700">{products.length}</strong> produk
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-neutral-500">Urutkan:</span>
          <Suspense>
            <SortDropdown active={searchParams.sort} />
          </Suspense>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <Suspense>
          <CatalogFilters
            categories={categories}
            brands={brands}
            active={searchParams}
          />
        </Suspense>

        <div className="min-w-0">
          {products.length === 0 ? (
            <div className="grid place-items-center rounded-2xl border border-dashed border-neutral-200 py-24 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-neutral-100 text-neutral-400">
                <SearchIcon width={26} height={26} />
              </span>
              <p className="mt-3 font-semibold text-ink">Produk tidak ditemukan</p>
              <p className="mt-1 text-sm text-neutral-500">
                Coba ubah filter atau kata kunci pencarian.
              </p>
              <Link href="/products" className="btn-ghost mt-5">
                Reset filter
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
