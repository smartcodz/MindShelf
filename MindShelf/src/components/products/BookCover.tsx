import { CATEGORIES } from "../../lib/constants";
import type { Product } from "../../types/product";

interface BookCoverProps {
  title: string;
  category: Product["category"];
}

interface CoverStyle {
  surface: string; // background
  ink: string; // text color
  rule: string; // the small line near the bottom
}

// Six looks, all built from brand colors. Each category gets its own look
// (by its position in CATEGORIES), so the shelf has variety but stays on brand.
const COVER_STYLES: readonly CoverStyle[] = [
  { surface: "bg-brand-800", ink: "text-brand-50", rule: "bg-brand-300" },
  { surface: "bg-brand-100", ink: "text-brand-900", rule: "bg-brand-600" },
  { surface: "bg-brand-600", ink: "text-white", rule: "bg-brand-200" },
  { surface: "bg-brand-200", ink: "text-brand-900", rule: "bg-brand-700" },
  { surface: "bg-brand-900", ink: "text-brand-100", rule: "bg-brand-400" },
  { surface: "bg-brand-50", ink: "text-brand-800", rule: "bg-brand-500" },
];

const DEFAULT_STYLE: CoverStyle = {
  surface: "bg-brand-800",
  ink: "text-brand-50",
  rule: "bg-brand-300",
};

// Draws a simple book cover. It fills its parent, so the parent decides the
// shape (we use a 2:3 box, like a real book).
export function BookCover({ title, category }: BookCoverProps) {
  // indexOf gives -1 for an unknown category, so we fall back to the first look.
  const index = Math.max(CATEGORIES.indexOf(category), 0) % COVER_STYLES.length;
  const style = COVER_STYLES[index] ?? DEFAULT_STYLE;

  return (
    <div
      role="img"
      aria-label={`Cover of ${title}`}
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden py-5 pl-6 pr-4 ${style.surface} ${style.ink}`}
    >
      {/* The "spine": a soft dark band down the left edge */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2.5 bg-black/15"
      />

      <p className="text-xs font-medium leading-tight">{category}</p>

      <p className="line-clamp-5 break-words font-display text-sm font-semibold leading-snug sm:text-base lg:text-lg">
        {title}
      </p>

      <div>
        <span
          aria-hidden="true"
          className={`block h-1 w-10 rounded-full ${style.rule}`}
        />
        <p className="mt-2 text-xs font-medium">MindShelf</p>
      </div>
    </div>
  );
}
