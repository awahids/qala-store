import Link from "next/link";
import type { Category } from "@/lib/types";
import { CategoryIcon } from "./icons";

export default function CategoryStrip({ categories }: { categories: Category[] }) {
  return (
    <section className="container-px mt-8 sm:mt-12">
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-4 sm:gap-3 md:grid-cols-8">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/products?category=${c.slug}`}
            className="group flex min-h-[82px] flex-col items-center justify-center gap-1.5 rounded-xl border border-neutral-100 bg-white px-2 py-3 text-center shadow-card transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-cardhover sm:min-h-0 sm:gap-2 sm:rounded-2xl sm:p-4"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600 transition group-hover:bg-brand-100 sm:h-12 sm:w-12 sm:rounded-xl">
              <CategoryIcon slug={c.slug} />
            </span>
            <span className="text-[11px] font-semibold leading-tight text-neutral-700 sm:text-xs">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
