import { StarIcon } from "./icons";

export default function StarRating({
  rating,
  count,
  size = "sm",
}: {
  rating: number;
  count?: number;
  size?: "sm" | "md";
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex text-amber-400">
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon
            key={i}
            className={i < Math.round(rating) ? "text-amber-400" : "text-neutral-200"}
            width={size === "md" ? 18 : 14}
            height={size === "md" ? 18 : 14}
          />
        ))}
      </div>
      <span className={size === "md" ? "text-sm text-neutral-600" : "text-xs text-neutral-500"}>
        {rating.toFixed(1)}
        {typeof count === "number" && <span className="text-neutral-400"> ({count})</span>}
      </span>
    </div>
  );
}
