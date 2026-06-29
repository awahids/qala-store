export type Category = {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
  sort: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  category_id: string | null;
  price: number;
  original_price: number | null;
  unit: string;
  image_url: string | null;
  rating: number;
  review_count: number;
  is_featured: boolean;
  is_promo: boolean;
  is_bestseller: boolean;
  badge: string | null;
  short_desc: string | null;
  description: string | null;
  category?: Category | null;
};

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  unit: string;
  image_url: string | null;
  qty: number;
};
