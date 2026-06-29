import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-px grid place-items-center py-28 text-center">
      <p className="font-display text-6xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-neutral-500">
        Produk atau halaman yang kamu cari mungkin sudah dipindahkan.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
