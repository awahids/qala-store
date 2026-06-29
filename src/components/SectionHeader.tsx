import Link from "next/link";
import { ChevronRight } from "./icons";

export default function SectionHeader({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle?: string;
  href?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3 sm:mb-6 sm:gap-4">
      <div>
        <h2 className="font-display text-xl font-bold leading-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 max-w-[15rem] text-xs leading-snug text-neutral-500 sm:max-w-none sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-0.5 text-xs font-semibold text-brand-600 hover:text-brand-700 sm:gap-1 sm:text-sm"
        >
          Lihat semua <ChevronRight />
        </Link>
      )}
    </div>
  );
}
