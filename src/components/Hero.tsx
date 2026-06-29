import Link from "next/link";
import { ChevronRight, SparkleIcon, TruckIcon, ShieldIcon, CheckCircleIcon } from "./icons";

export default function Hero() {
  return (
    <section className="container-px pt-6">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy via-brand-700 to-brand-500 px-6 py-12 text-white sm:px-12 sm:py-16">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
            <SparkleIcon width={14} height={14} /> Grand Opening · Diskon s/d 25%
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Semua kebutuhan <span className="text-brand-100">F&amp;B &amp; kafe</span> kamu, dalam satu tempat.
          </h1>
          <p className="mt-4 max-w-lg text-brand-50/90">
            Sirup premium, bubuk, saus, biji kopi, hingga peralatan barista —
            original, bergaransi, dan siap kirim ke seluruh Indonesia.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/products" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50">
              Belanja Sekarang <ChevronRight />
            </Link>
            <Link href="/products?promo=1" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
              Lihat Promo
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-50/90">
            <span className="inline-flex items-center gap-2"><TruckIcon width={18} height={18} /> Gratis ongkir min. Rp150rb</span>
            <span className="inline-flex items-center gap-2"><ShieldIcon width={18} height={18} /> 100% Original</span>
            <span className="inline-flex items-center gap-2"><CheckCircleIcon width={18} height={18} /> BPOM &amp; Halal</span>
          </div>
        </div>
      </div>
    </section>
  );
}
