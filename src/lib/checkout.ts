import type { CartItem } from "./types";
import { rupiah } from "./format";

export const FREE_SHIP_MIN = 150000;
export const SHIP_FEE = 20000;
export const VOUCHER_CODE = "RASA10";
export const VOUCHER_RATE = 0.1;
export const WHATSAPP_NUMBER = "628118003357";

export type CustomerInfo = {
  name: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
};

export type Order = {
  number: string;
  items: CartItem[];
  customer: CustomerInfo;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  voucher?: string;
  createdAt: string;
};

/** Shared pricing so the cart and checkout always agree. */
export function calcTotals(subtotal: number, voucherApplied: boolean) {
  const discount = voucherApplied ? Math.round(subtotal * VOUCHER_RATE) : 0;
  const shipping = subtotal >= FREE_SHIP_MIN || subtotal === 0 ? 0 : SHIP_FEE;
  const total = subtotal - discount + shipping;
  return { discount, shipping, total };
}

export function makeOrderNumber(): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `QS-${ymd}-${rand}`;
}

const ORDER_KEY = "rasa-last-order";

export function saveOrder(order: Order) {
  try {
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {}
}

export function getLastOrder(): Order | null {
  try {
    const raw = localStorage.getItem(ORDER_KEY);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
}

/** Build a wa.me deep link with the full order details pre-filled. */
export function buildWhatsappUrl(order: Order): string {
  const lines: string[] = [
    "Halo Qala Store, saya mau pesan: 🛒",
    "",
    `*Order ${order.number}*`,
  ];
  order.items.forEach((i) => {
    lines.push(`• ${i.name} (${i.qty} ${i.unit}) — ${rupiah(i.price * i.qty)}`);
  });
  lines.push("");
  lines.push(`Subtotal: ${rupiah(order.subtotal)}`);
  if (order.discount > 0) {
    lines.push(`Diskon (${order.voucher}): -${rupiah(order.discount)}`);
  }
  lines.push(`Ongkir: ${order.shipping === 0 ? "GRATIS" : rupiah(order.shipping)}`);
  lines.push(`*Total: ${rupiah(order.total)}*`);
  lines.push("");
  lines.push("--- Data Pengiriman ---");
  lines.push(`Nama: ${order.customer.name}`);
  lines.push(`No. HP: ${order.customer.phone}`);
  lines.push(`Alamat: ${order.customer.address}, ${order.customer.city}`);
  if (order.customer.notes) lines.push(`Catatan: ${order.customer.notes}`);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
