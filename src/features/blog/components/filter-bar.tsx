import Link from "next/link";
import type { Category } from "@/features/category";
import { listHref, sorts, type Sort } from "../lib/sorts";

const chip =
  "rounded-full border border-line px-3 py-1 hover:bg-line aria-[current=true]:border-foreground aria-[current=true]:bg-foreground aria-[current=true]:text-background";

// Plain links, so the choice lives in the URL and no browser JavaScript is needed.
export function FilterBar({
  categories,
  category,
  sort,
  q,
}: {
  categories: Category[];
  category?: string;
  sort: Sort;
  q?: string;
}) {
  const options = [{ id: undefined, name: "All" }, ...categories];
  return (
    <div className="mt-6 space-y-3 text-sm">
      <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Link
            key={option.name}
            href={listHref({ q, sort, category: option.id })}
            aria-current={option.id === category ? "true" : undefined}
            className={chip}
          >
            {option.name}
          </Link>
        ))}
      </nav>
      <nav
        aria-label="Sort posts"
        className="flex flex-wrap items-center gap-2"
      >
        <span className="text-muted">Sort</span>
        {Object.entries(sorts).map(([key, { label }]) => (
          <Link
            key={key}
            href={listHref({ q, category, sort: key as Sort })}
            aria-current={key === sort ? "true" : undefined}
            className={chip}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
