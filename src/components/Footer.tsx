import Link from "next/link";
import { TruckIcon, ShieldIcon, TagIcon, LeafIcon, PinIcon, PhoneIcon } from "./icons";

const BADGES = [
  { icon: TruckIcon, title: "Pengiriman Nasional", sub: "Seluruh Indonesia" },
  { icon: ShieldIcon, title: "100% Original", sub: "Bergaransi resmi" },
  { icon: TagIcon, title: "Harga Terbaik", sub: "Promo tiap hari" },
  { icon: LeafIcon, title: "BPOM & Halal", sub: "Aman & tersertifikasi" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-neutral-100 bg-cream pb-20 sm:mt-16 lg:pb-0">
      <div className="container-px grid grid-cols-2 gap-3 border-b border-neutral-200 py-6 sm:grid-cols-4 sm:gap-6 sm:py-10">
        {BADGES.map((b) => (
          <div key={b.title} className="flex items-center gap-2.5 sm:gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700 sm:h-11 sm:w-11 sm:rounded-xl">
              <b.icon />
            </span>
            <div>
              <p className="text-xs font-semibold leading-tight text-ink sm:text-sm">{b.title}</p>
              <p className="text-[11px] leading-tight text-neutral-500 sm:text-xs">{b.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="container-px grid gap-6 py-8 sm:py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 font-display text-lg font-bold text-white">
              Q
            </span>
            <span className="font-display text-xl font-bold text-ink">
              Qala <span className="text-brand-600">Store</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500 sm:mt-4">
            Marketplace bahan & peralatan F&amp;B untuk kafe, restoran, dan rumahan.
            Sirup premium, kopi, dan kebutuhan HORECA dalam satu tempat.
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-600 sm:mt-4">
            <span className="inline-flex items-center gap-1.5"><PinIcon width={15} height={15} /> Jl. Industri Raya No. 8, Jakarta</span>
            <span className="inline-flex items-center gap-1.5"><PhoneIcon width={15} height={15} /> 0811-8003-357</span>
          </p>
        </div>

        <FooterCol
          title="Perusahaan"
          links={[
            ["Tentang Kami", "/about"],
            ["Hubungi Kami", "/contact"],
            ["Karier", "/careers"],
            ["Blog", "/blog"],
          ]}
        />
        <FooterCol
          title="Bantuan"
          links={[
            ["Cara Belanja", "/help"],
            ["Pengiriman", "/shipping"],
            ["Pengembalian", "/returns"],
            ["FAQ", "/faq"],
          ]}
        />
        <FooterCol
          title="Akun"
          links={[
            ["Masuk", "/login"],
            ["Keranjang", "/cart"],
            ["Katalog", "/products"],
            ["Promo", "/products?promo=1"],
          ]}
        />
      </div>

      <div className="border-t border-neutral-200">
        <div className="container-px flex flex-col items-center justify-between gap-2 py-4 text-xs text-neutral-500 sm:flex-row sm:py-5">
          <p>© {new Date().getFullYear()} Qala Store. Seluruh hak cipta dilindungi.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-brand-700">Syarat &amp; Ketentuan</Link>
            <Link href="#" className="hover:text-brand-700">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <h4 className="mb-3 text-sm font-semibold text-ink">{title}</h4>
      <ul className="space-y-2 sm:space-y-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link
              href={href}
              className="text-sm text-neutral-500 transition hover:text-brand-700"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
