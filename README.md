# RasaStore — Marketplace F&B / HORECA (Next.js + Supabase)

Cloning ulang **rasagroup.stt.co.id** dengan UI/UX yang lebih modern, terinspirasi
gaya bersih ala **Otten Coffee**: hero hangat, kartu produk rapih, search menonjol,
trust badges, dan flow belanja yang ringkas.

Dibangun dengan **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, dengan
**Supabase** sebagai database & backend.

---

## ✨ Fitur

- **Beranda** — hero, strip kategori, promo, banner bundle, paling laris, produk terbaru.
- **Katalog** — filter kategori & brand, sortir (harga/rating/nama), pencarian teks, empty-state.
- **Detail produk** — galeri, harga + diskon, qty selector, ulasan, produk terkait, assurance badges.
- **Keranjang** — qty editor, progress gratis ongkir, voucher (`RASA10`), ringkasan & total (localStorage).
- **Login / Daftar** — email-password + Google OAuth via Supabase Auth.
- **Responsif** penuh (mobile → desktop) dengan navbar mobile.

## 🎨 Desain

- Palet hangat **brand amber/coffee** (`tailwind.config.ts`) di atas latar putih bersih.
- Font: **Poppins** (display/heading) + **Inter** (body) via `next/font`.
- Komponen: kartu `rounded-2xl`, shadow halus, hover lift, badge promo/best-seller.

---

## 🚀 Menjalankan

```bash
# 1. Install dependency
npm install

# 2. Siapkan environment
cp .env.local.example .env.local   # nilai default sudah terisi ke project Supabase

# 3. Jalankan
npm run dev      # http://localhost:3000
```

Script lain: `npm run build`, `npm run start`, `npm run typecheck`, `npm run lint`.

> Catatan: `npm install` tidak dijalankan di lingkungan pembuatan karena batas waktu
> eksekusi sandbox. Jalankan langkah di atas di mesin Anda — semua file sumber sudah lengkap.

---

## 🛠️ Troubleshooting

**Error `Cannot find module 'nanoid/non-secure'` / warning `node_modules/nanoid isn't a directory`**
Ini tanda `node_modules` korup karena `npm install` sebelumnya terputus. Install ulang bersih:

```bash
cd rasa-store
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

(Di Windows PowerShell: `Remove-Item -Recurse -Force node_modules, package-lock.json, .next`.)
Pastikan install berjalan sampai selesai tanpa di-cancel.

## 🗄️ Supabase (sudah aktif)

- **Project:** `awhids` (`ebpppfegdesvubxqnmye`), region `ap-southeast-1`.
- **URL:** `https://ebpppfegdesvubxqnmye.supabase.co`
- **Tabel** (prefix `store_`, additive — tidak menyentuh tabel lain di project):
  - `store_categories` — 8 baris (Syrup, Powder, Sauce, Puree, Coffee, Tea, Topping, Tools)
  - `store_products` — 16 produk contoh, semua tertaut kategori
- **RLS:** aktif dengan policy **public read** (SELECT untuk semua) — cocok untuk katalog publik.
- Skema ada di `supabase/migrations/0001_store_schema.sql`.

### 🔑 Mengaktifkan Login dengan Google (wajib agar tombol Google berfungsi)

Kode-nya sudah siap (`signInWithOAuth` + handling sesi). Yang perlu kamu lakukan hanya
konfigurasi kredensial — ±10 menit, sekali saja.

**1. Buat OAuth Client di Google Cloud Console** (https://console.cloud.google.com)
- Buat/ pilih project → **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
- Application type: **Web application**.
- **Authorized JavaScript origins:**
  - `http://localhost:3000`
  - (nanti tambahkan domain produksimu, mis. `https://tokomu.com`)
- **Authorized redirect URIs:**
  - `https://ebpppfegdesvubxqnmye.supabase.co/auth/v1/callback`
- Simpan, lalu salin **Client ID** dan **Client Secret**.

> Jika diminta, isi dulu **OAuth consent screen** (External, isi nama app + email),
> dan tambahkan email kamu di **Test users** agar bisa login saat status "Testing".

**2. Aktifkan di Supabase** → Dashboard project `awhids` →
**Authentication → Sign In / Providers → Google**:
- Toggle **Enable**.
- Tempel **Client ID** dan **Client Secret** dari langkah 1 → **Save**.

**3. Atur URL** → **Authentication → URL Configuration**:
- **Site URL:** `http://localhost:3000`
- **Redirect URLs:** tambahkan `http://localhost:3000/**`

Setelah itu, jalankan `npm run dev`, buka `/login`, klik **Lanjutkan dengan Google** —
kamu akan diarahkan ke Google, lalu kembali dalam keadaan sudah login (nama akun muncul
di kanan atas navbar, lengkap dengan menu **Keluar**).

> Catatan: provider config Google tidak bisa diaktifkan otomatis dari sini karena butuh
> kredensial dari akun Google Cloud milikmu — hanya langkah di atas yang manual.

---

## 📁 Struktur

```
src/
  app/
    layout.tsx              # root layout + CartProvider + Navbar/Footer
    page.tsx                # Beranda
    products/page.tsx       # Katalog (filter, sort, search)
    products/[slug]/page.tsx# Detail produk
    cart/page.tsx           # Keranjang
    login/page.tsx          # Login / Daftar (Supabase Auth)
    not-found.tsx           # 404
  components/               # Navbar, Footer, ProductCard, Hero, dst.
  context/CartContext.tsx   # state keranjang (localStorage)
  lib/
    queries.ts              # query Supabase (server-side)
    supabase/{server,client}.ts
    types.ts, format.ts
supabase/migrations/        # SQL skema
```

## 🔧 Catatan teknis

- Data produk diambil **server-side** (RSC) lewat anon/publishable key (read-only, aman karena RLS).
- Keranjang **client-side** via React Context + `localStorage` (tanpa perlu login).
- Auth memakai browser client singleton (`lib/supabase/client.ts`).
- Untuk mengganti gambar produk, update kolom `image_url` di `store_products`
  (saat ini memakai foto Unsplash sebagai placeholder rapi).
