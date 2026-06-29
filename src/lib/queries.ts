import { unstable_cache } from "next/cache";
import { createServerClient } from "./supabase/server";
import { buildProductSearchFilter } from "./postgrestFilter";
import type { Category, Product } from "./types";

const PRODUCT_COLS =
  "id,slug,name,brand,category_id,price,original_price,unit,image_url,rating,review_count,is_featured,is_promo,is_bestseller,badge,short_desc,description";

export async function getCategories(): Promise<Category[]> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("store_categories")
    .select("id,slug,name,icon,sort")
    .order("sort", { ascending: true });
  if (error) console.error("[getCategories]", error.message);
  return (data as Category[]) ?? [];
}

export async function getProducts(opts: {
  category?: string;
  brand?: string;
  sort?: string;
  promo?: boolean;
  q?: string;
  limit?: number;
} = {}): Promise<Product[]> {
  const sb = createServerClient();
  let q = sb.from("store_products").select(PRODUCT_COLS);

  if (opts.promo) q = q.eq("is_promo", true);
  if (opts.brand) q = q.eq("brand", opts.brand);
  if (opts.q) {
    const searchFilter = buildProductSearchFilter(opts.q);
    if (searchFilter) q = q.or(searchFilter);
  }

  if (opts.category) {
    const { data: cat } = await sb
      .from("store_categories")
      .select("id")
      .eq("slug", opts.category)
      .maybeSingle();
    if (cat?.id) q = q.eq("category_id", cat.id);
  }

  switch (opts.sort) {
    case "price_low":
      q = q.order("price", { ascending: true });
      break;
    case "price_high":
      q = q.order("price", { ascending: false });
      break;
    case "name":
      q = q.order("name", { ascending: true });
      break;
    case "rating":
      q = q.order("rating", { ascending: false });
      break;
    default:
      q = q.order("created_at", { ascending: false });
  }

  if (opts.limit) q = q.limit(opts.limit);

  const { data, error } = await q;
  if (error) console.error("[getProducts]", error.message);
  return (data as Product[]) ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const sb = createServerClient();
  const { data } = await sb
    .from("store_products")
    .select(`${PRODUCT_COLS}, category:store_categories(id,slug,name,icon,sort)`)
    .eq("slug", slug)
    .maybeSingle();
  return (data as unknown as Product) ?? null;
}

export async function getBrands(): Promise<string[]> {
  const sb = createServerClient();
  const { data } = await sb.from("store_products").select("brand");
  const set = new Set<string>();
  (data ?? []).forEach((r: { brand: string | null }) => {
    if (r.brand) set.add(r.brand);
  });
  return Array.from(set).sort();
}

export const getNavigationData = unstable_cache(
  async () => {
    const [categories, brands, featured] = await Promise.all([
      getCategories(),
      getBrands(),
      getProducts({ sort: "rating", limit: 24 }),
    ]);

    return { categories, brands, featured };
  },
  ["store-navigation"],
  { revalidate: 300 }
);
