import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getProducts } from "@/lib/queries";
import { rupiah, discountPct } from "@/lib/format";
import StarRating from "@/components/StarRating";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import StickyBuyBar from "@/components/StickyBuyBar";
import { TruckIcon, ShieldIcon, LeafIcon, FlameIcon, ChatIcon, CheckCircleIcon } from "@/components/icons";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: "Produk tidak ditemukan" };
  return {
    title: `${product.name} | Qala Store`,
    description: product.short_desc ?? undefined,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Qala Store`,
      description: product.short_desc ?? undefined,
      url: `/products/${product.slug}`,
      type: "website",
      images: product.image_url ? [{ url: product.image_url, alt: product.name }] : undefined,
    },
  };
}

const REVIEWS = [
  { name: "Andi Wijaya", date: "12 Mar 2026", stars: 5, text: "Kualitas premium, rasa autentik. Pengiriman cepat dan packing rapi!" },
  { name: "Siti Aminah", date: "05 Apr 2026", stars: 5, text: "Cocok buat campuran minuman di kafe saya. Pelanggan pada suka, pasti reorder." },
  { name: "Budi Santoso", date: "20 Apr 2026", stars: 4, text: "Packaging aman tidak bocor. Sesuai deskripsi, harga bersaing." },
];

export default async function ProductDetail({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const off = discountPct(product.price, product.original_price);
  const related = (
    await getProducts({
      category: product.category?.slug,
      limit: 5,
    })
  ).filter((p) => p.id !== product.id).slice(0, 4);
  const productUrl = absoluteUrl(`/products/${product.slug}`);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.image_url ? [product.image_url] : undefined,
    description: product.description ?? product.short_desc ?? product.name,
    brand: {
      "@type": "Brand",
      name: product.brand ?? "Qala Store",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.review_count,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "IDR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
  const breadcrumbJsonLd = {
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
        item: absoluteUrl("/products"),
      },
      ...(product.category
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: product.category.name,
              item: absoluteUrl(`/products?category=${product.category.slug}`),
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: product.category ? 4 : 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <div className="container-px py-5 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd, breadcrumbJsonLd]),
        }}
      />
      <nav className="mb-4 flex flex-wrap items-center gap-2 text-xs text-neutral-400 sm:mb-6">
        <Link href="/" className="hover:text-brand-600">Beranda</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-brand-600">Katalog</Link>
        {product.category && (
          <>
            <span>/</span>
            <Link href={`/products?category=${product.category.slug}`} className="hover:text-brand-600">
              {product.category.name}
            </Link>
          </>
        )}
      </nav>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-neutral-100 bg-neutral-100 sm:aspect-square sm:rounded-2xl lg:aspect-square">
          {product.image_url && (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          )}
          {off && (
            <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2.5 py-1 text-xs font-bold text-white sm:left-4 sm:top-4 sm:px-3 sm:text-sm">
              Hemat {off}%
            </span>
          )}
        </div>

        <div>
          {product.brand && (
            <span className="text-[11px] font-bold uppercase tracking-wide text-brand-600 sm:text-xs">
              {product.brand}
            </span>
          )}
          <h1 className="mt-1 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
            {product.name}
          </h1>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-3 sm:gap-3">
            <StarRating rating={product.rating} count={product.review_count} size="md" />
            {product.is_bestseller && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
                <FlameIcon width={14} height={14} /> Best Seller
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-end gap-x-2.5 gap-y-1 sm:mt-5 sm:gap-3">
            <span className="font-display text-[2rem] font-extrabold leading-none text-brand-700 sm:text-4xl">
              {rupiah(product.price)}
            </span>
            {product.original_price && (
              <span className="mb-1 text-lg text-neutral-400 line-through">
                {rupiah(product.original_price)}
              </span>
            )}
            <span className="mb-1.5 text-sm text-neutral-400">/ {product.unit}</span>
          </div>

          {product.short_desc && (
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base">{product.short_desc}</p>
          )}

          <div id="buybox" className="mt-5 rounded-xl border border-brand-100 bg-brand-50/70 p-4 sm:mt-6 sm:rounded-2xl sm:p-5">
            <AddToCartButton product={product} withQty />
            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-snug text-neutral-500 sm:text-xs">
              <ChatIcon width={14} height={14} /> Butuh jumlah besar / grosir?{" "}
              <a
                href="https://wa.me/628118003357"
                className="font-semibold text-brand-700 hover:underline"
              >
                Chat tim kami via WhatsApp
              </a>
            </p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] sm:mt-6 sm:gap-3 sm:text-xs">
            <Assurance icon={TruckIcon} label="Kirim se-Indonesia" />
            <Assurance icon={ShieldIcon} label="100% Original" />
            <Assurance icon={LeafIcon} label="BPOM & Halal" />
          </div>
        </div>
      </div>

      {/* Description + reviews */}
      <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
        <div>
          <h2 className="font-display text-lg font-bold text-ink sm:text-xl">Deskripsi Produk</h2>
          <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-neutral-600 sm:mt-3 sm:text-base">
            {product.description ?? product.short_desc}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-neutral-600">
            <li className="flex items-center gap-2"><CheckCircleIcon width={17} height={17} className="text-green-600" /> Sertifikasi BPOM &amp; Halal MUI</li>
            <li className="flex items-center gap-2"><CheckCircleIcon width={17} height={17} className="text-green-600" /> Best before 12 bulan dari tanggal produksi</li>
            <li className="flex items-center gap-2"><CheckCircleIcon width={17} height={17} className="text-green-600" /> Cocok untuk HORECA &amp; penggunaan rumahan</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-ink sm:text-xl">
            Ulasan Pelanggan
          </h2>
          <div className="mt-2.5 flex items-center gap-3 rounded-xl bg-brand-50 p-3 sm:mt-3 sm:p-4">
            <span className="font-display text-3xl font-bold text-brand-700">
              {product.rating.toFixed(1)}
            </span>
            <div>
              <StarRating rating={product.rating} />
              <p className="text-xs text-neutral-500">
                {product.review_count} ulasan
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-3 sm:space-y-4">
            {REVIEWS.map((r) => (
              <div key={r.name} className="border-b border-neutral-100 pb-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink">{r.name}</p>
                  <span className="text-xs text-neutral-400">{r.date}</span>
                </div>
                <StarRating rating={r.stars} />
                <p className="mt-1.5 text-sm text-neutral-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12 sm:mt-16">
          <h2 className="mb-4 font-display text-xl font-bold text-ink sm:mb-6 sm:text-2xl">
            Produk Terkait
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      <StickyBuyBar product={product} />
    </div>
  );
}

function Assurance({
  icon: Icon,
  label,
}: {
  icon: (p: any) => JSX.Element;
  label: string;
}) {
  return (
    <div className="flex min-h-[74px] flex-col items-center justify-center gap-1 rounded-xl border border-neutral-100 px-1.5 py-2 text-neutral-600 sm:min-h-0 sm:gap-1.5 sm:py-3">
      <span className="text-brand-600 [&>svg]:h-4 [&>svg]:w-4 sm:[&>svg]:h-5 sm:[&>svg]:w-5">
        <Icon />
      </span>
      {label}
    </div>
  );
}
