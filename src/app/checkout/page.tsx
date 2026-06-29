"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { rupiah } from "@/lib/format";
import {
  calcTotals,
  buildWhatsappUrl,
  makeOrderNumber,
  saveOrder,
  VOUCHER_CODE,
  FREE_SHIP_MIN,
  type Order,
} from "@/lib/checkout";
import { CartIcon, ChatIcon, LockIcon, TruckIcon, CheckIcon } from "@/components/icons";

type Errors = Partial<Record<"name" | "phone" | "address" | "city", string>>;

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });
  const [voucher, setVoucher] = useState("");
  const [applied, setApplied] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // prefill name from the logged-in user when available
  useEffect(() => {
    const name =
      (user?.user_metadata?.full_name as string | undefined) ??
      (user?.user_metadata?.name as string | undefined);
    if (name) setForm((f) => (f.name ? f : { ...f, name }));
  }, [user]);

  const { discount, shipping, total } = calcTotals(subtotal, applied);
  const toFreeShip = Math.max(0, FREE_SHIP_MIN - subtotal);

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Nama wajib diisi";
    if (!form.phone.trim()) e.phone = "Nomor WhatsApp wajib diisi";
    else if (!/^[0-9+\s-]{8,}$/.test(form.phone.trim()))
      e.phone = "Nomor tidak valid";
    if (!form.address.trim()) e.address = "Alamat wajib diisi";
    if (!form.city.trim()) e.city = "Kota wajib diisi";
    return e;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      const first = formRef.current?.querySelector<HTMLElement>(
        `[name="${Object.keys(e)[0]}"]`
      );
      first?.focus();
      return;
    }

    setSubmitting(true);
    const order: Order = {
      number: makeOrderNumber(),
      items,
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        notes: form.notes.trim() || undefined,
      },
      subtotal,
      discount,
      shipping,
      total,
      voucher: applied ? VOUCHER_CODE : undefined,
      createdAt: new Date().toISOString(),
    };

    saveOrder(order);
    // open WhatsApp in a new tab from within the click gesture (popup-safe)
    window.open(buildWhatsappUrl(order), "_blank", "noopener");
    clear();
    router.push("/checkout/success");
  }

  if (items.length === 0) {
    return (
      <div className="container-px py-20">
        <div className="mx-auto grid max-w-md place-items-center rounded-2xl border border-dashed border-neutral-200 py-16 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-500">
            <CartIcon width={30} height={30} />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">
            Keranjang masih kosong
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Tambahkan produk dulu sebelum checkout.
          </p>
          <Link href="/products" className="btn-primary mt-6">
            Mulai Belanja
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-px py-8">
      <nav className="mb-2 flex items-center gap-2 text-xs text-neutral-400">
        <Link href="/cart" className="hover:text-brand-600">
          Keranjang
        </Link>
        <span>/</span>
        <span className="text-neutral-600">Checkout</span>
      </nav>
      <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">Checkout</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Lengkapi data pengiriman — pesanan diteruskan ke tim kami via WhatsApp.
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]"
      >
        {/* Customer details */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-card sm:p-6">
            <h2 className="font-display text-lg font-bold text-ink">Data Pengiriman</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                label="Nama lengkap"
                name="name"
                value={form.name}
                onChange={(v) => set("name", v)}
                error={errors.name}
                autoComplete="name"
                placeholder="cth. Andi Wijaya"
              />
              <Field
                label="Nomor WhatsApp"
                name="phone"
                value={form.phone}
                onChange={(v) => set("phone", v)}
                error={errors.phone}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="cth. 0811-8003-357"
              />
            </div>

            <div className="mt-4">
              <Label htmlFor="address" required>
                Alamat lengkap
              </Label>
              <textarea
                id="address"
                name="address"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                rows={3}
                autoComplete="street-address"
                placeholder="Nama jalan, nomor, RT/RW, kecamatan, kode pos"
                className={inputCls(!!errors.address)}
              />
              {errors.address && <ErrorText>{errors.address}</ErrorText>}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                label="Kota / Kabupaten"
                name="city"
                value={form.city}
                onChange={(v) => set("city", v)}
                error={errors.city}
                autoComplete="address-level2"
                placeholder="cth. Jakarta Selatan"
              />
              <Field
                label="Catatan (opsional)"
                name="notes"
                value={form.notes}
                onChange={(v) => set("notes", v)}
                placeholder="cth. titip ke satpam"
              />
            </div>
          </div>

          <Link
            href="/cart"
            className="inline-block text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            ← Kembali ke keranjang
          </Link>
        </div>

        {/* Order summary */}
        <div className="h-fit rounded-2xl border border-neutral-100 bg-white p-6 shadow-card lg:sticky lg:top-28">
          <h2 className="font-display text-lg font-bold text-ink">Ringkasan Pesanan</h2>

          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-neutral-50">
                  {item.image_url && (
                    <Image
                      src={item.image_url}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  )}
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                    {item.qty}
                  </span>
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-neutral-700">
                  {item.name}
                </span>
                <span className="shrink-0 text-sm font-semibold text-ink">
                  {rupiah(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex gap-2">
            <input
              value={voucher}
              onChange={(e) => setVoucher(e.target.value)}
              placeholder="Kode voucher (coba: RASA10)"
              className="w-full rounded-full border border-neutral-200 px-4 py-2 text-sm outline-none focus:border-brand-400"
            />
            <button
              type="button"
              onClick={() =>
                setApplied(voucher.trim().toUpperCase() === VOUCHER_CODE)
              }
              className="btn-ghost px-4 py-2"
            >
              Pakai
            </button>
          </div>
          {applied && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-green-600">
              <CheckIcon width={14} height={14} /> Voucher {VOUCHER_CODE} diterapkan
            </p>
          )}

          {subtotal < FREE_SHIP_MIN && (
            <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs text-brand-800">
              <TruckIcon width={14} height={14} /> Belanja {rupiah(toFreeShip)} lagi untuk
              gratis ongkir
            </p>
          )}

          <dl className="mt-4 space-y-2.5 border-t border-neutral-100 pt-4 text-sm">
            <Row label="Subtotal" value={rupiah(subtotal)} />
            {discount > 0 && (
              <Row label="Diskon" value={`- ${rupiah(discount)}`} accent />
            )}
            <Row
              label="Ongkir"
              value={shipping === 0 ? "GRATIS" : rupiah(shipping)}
              accent={shipping === 0}
            />
            <div className="border-t border-neutral-100 pt-2.5">
              <Row label="Total" value={rupiah(total)} bold />
            </div>
          </dl>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary mt-6 w-full py-3"
          >
            <ChatIcon width={18} height={18} />
            {submitting ? "Memproses…" : "Pesan via WhatsApp"}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-neutral-400">
            <LockIcon width={13} height={13} /> Data kamu hanya dipakai untuk proses pesanan
          </p>
        </div>
      </form>
    </div>
  );
}

const inputCls = (hasError: boolean) =>
  `mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-400 ${
    hasError ? "border-rose-300 bg-rose-50/40" : "border-neutral-200"
  }`;

function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-neutral-700">
      {children} {required && <span className="text-rose-500">*</span>}
    </label>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
      {children}
    </p>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "tel" | "text" | "numeric";
}) {
  const required = name !== "notes";
  return (
    <div>
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={inputCls(!!error)}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  );
}

function Row({
  label,
  value,
  bold,
  accent,
}: {
  label: string;
  value: string;
  bold?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt className={bold ? "font-bold text-ink" : "text-neutral-500"}>{label}</dt>
      <dd
        className={`${
          bold ? "font-display text-lg font-bold text-brand-700" : "font-semibold"
        } ${accent ? "text-green-600" : "text-ink"}`}
      >
        {value}
      </dd>
    </div>
  );
}
