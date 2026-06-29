"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { ChevronRight, SparkleIcon, TruckIcon, ShieldIcon, CheckCircleIcon } from "./icons";

type Slide = {
  tag: string;
  title: React.ReactNode;
  desc: string;
  cta: { label: string; href: string };
  cta2?: { label: string; href: string };
  bg: string;
  image?: string;
};

const SLIDES: Slide[] = [
  {
    tag: "Grand Opening · Diskon s/d 25%",
    title: (
      <>
        Semua kebutuhan <span className="text-seafoam">F&amp;B &amp; kafe</span> kamu, dalam satu tempat.
      </>
    ),
    desc: "Sirup premium, bubuk, saus, biji kopi, hingga peralatan barista — original, bergaransi, dan siap kirim ke seluruh Indonesia.",
    cta: { label: "Belanja Sekarang", href: "/products" },
    cta2: { label: "Lihat Promo", href: "/products?promo=1" },
    bg: "linear-gradient(135deg,#1a2332 0%,#205d5e 55%,#2d8b8b 100%)",
  },
  {
    tag: "Promo Spesial",
    title: (
      <>
        Hemat hingga <span className="text-seafoam">25%</span> untuk sirup &amp; bahan minuman.
      </>
    ),
    desc: "Penawaran terbatas selama grand opening. Lengkapi stok kafe & restoranmu dengan harga terbaik.",
    cta: { label: "Lihat Semua Promo", href: "/products?promo=1" },
    bg: "linear-gradient(135deg,#102a2b 0%,#1a2332 50%,#205d5e 100%)",
    image:
      "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=1400&q=80",
  },
  {
    tag: "Biji Kopi Segar",
    title: (
      <>
        Biji kopi <span className="text-seafoam">roast to order</span>, sangrai sesuai pesanan.
      </>
    ),
    desc: "Arabika single origin & house blend, dipanggang segar untuk aroma dan rasa terbaik di setiap cangkir.",
    cta: { label: "Belanja Biji Kopi", href: "/products?category=coffee" },
    bg: "linear-gradient(135deg,#1a2332 0%,#231d16 60%,#3a2a1d 100%)",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1400&q=80",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const count = SLIDES.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduceMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 5500);
    return () => clearInterval(t);
  }, [paused, reduceMotion, count]);

  return (
    <section className="container-px pt-4 sm:pt-6">
      <div
        className="group relative overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Track */}
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {SLIDES.map((s, i) => {
            const Heading = i === 0 ? "h1" : "h2";

            return (
              <div
                key={i}
                aria-label={`Slide ${i + 1} dari ${count}`}
                aria-roledescription="slide"
                className="relative min-h-[280px] w-full shrink-0 sm:min-h-[420px]"
                role="group"
                style={{ background: s.bg }}
              >
                {s.image && (
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
                    style={{ backgroundImage: `url(${s.image})` }}
                    aria-hidden
                  />
                )}
                <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-2xl" aria-hidden />

                <div className="relative flex h-full flex-col justify-center px-5 py-8 text-white sm:px-12 sm:py-16">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur sm:gap-2 sm:px-3 sm:text-xs">
                      <SparkleIcon width={14} height={14} /> {s.tag}
                    </span>
                    <Heading className="mt-4 max-w-[18rem] font-display text-[1.55rem] font-extrabold leading-tight sm:mt-5 sm:max-w-2xl sm:text-5xl">
                      {s.title}
                    </Heading>
                    <p className="mt-3 max-w-[17rem] text-sm leading-relaxed text-white/82 sm:mt-4 sm:max-w-lg sm:text-base">{s.desc}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        href={s.cta.href}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-navy transition hover:bg-brand-50 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
                      >
                        {s.cta.label} <ChevronRight />
                      </Link>
                      {s.cta2 && (
                        <Link
                          href={s.cta2.href}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/40 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
                        >
                          {s.cta2.label}
                        </Link>
                      )}
                    </div>
                    <div className="mt-8 hidden flex-wrap gap-x-6 gap-y-2 text-sm text-white/85 sm:flex">
                      <span className="inline-flex items-center gap-2"><TruckIcon width={18} height={18} /> Gratis ongkir min. Rp150rb</span>
                      <span className="inline-flex items-center gap-2"><ShieldIcon width={18} height={18} /> 100% Original</span>
                      <span className="inline-flex items-center gap-2"><CheckCircleIcon width={18} height={18} /> BPOM &amp; Halal</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Arrows */}
        <button
          onClick={() => go(index - 1)}
          aria-label="Sebelumnya"
          className="absolute left-3 top-1/2 hidden -translate-y-1/2 place-items-center rounded-full bg-white/20 p-2 text-white opacity-0 backdrop-blur transition hover:bg-white/30 group-hover:opacity-100 sm:grid"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        <button
          onClick={() => go(index + 1)}
          aria-label="Berikutnya"
          className="absolute right-3 top-1/2 hidden -translate-y-1/2 place-items-center rounded-full bg-white/20 p-2 text-white opacity-0 backdrop-blur transition hover:bg-white/30 group-hover:opacity-100 sm:grid"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
