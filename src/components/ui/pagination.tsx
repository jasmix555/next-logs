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
  return null;
}
