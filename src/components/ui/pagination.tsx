import Link from "next/link";

const button = "rounded-lg border border-line px-3 py-2 hover:bg-line";

/**
 * [JASON WRITES]
 * TODO: links between the pages of a list.
 * - Show nothing when there is only one page.
 * - Previous, next and the page numbers, as real links built with `hrefFor`.
 * - Screen readers must be able to tell it is pagination and which page is
 *   the current one.
 * - No "use client".
 */
export function Pagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav
      aria-label="pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-2 text-sm"
    >
      {page > 1 && (
        <Link className={button} href={hrefFor(page - 1)}>
          Previous
        </Link>
      )}
      {Array.from({ length: totalPages }, (__, i) => i + 1).map((n) => (
        <Link
          key={n}
          className={`${button} aria-[current=page]:border-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background`}
          href={hrefFor(n)}
          aria-current={n === page ? "page" : undefined}
        >
          {n}
        </Link>
      ))}
      {page < totalPages && (
        <Link className={button} href={hrefFor(page + 1)}>
          Next
        </Link>
      )}
    </nav>
  );
}
