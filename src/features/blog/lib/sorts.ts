// The only sort orders the list page accepts. `orders` is microCMS syntax.
export const sorts = {
  newest: { label: "Newest", orders: "-publishedAt" },
  oldest: { label: "Oldest", orders: "publishedAt" },
  quick: { label: "Quick reads", orders: "readingTime" },
} as const;

export type Sort = keyof typeof sorts;

export const toSort = (value: unknown): Sort =>
  typeof value === "string" && Object.hasOwn(sorts, value)
    ? (value as Sort)
    : "newest";

/** `/blog?...` for a choice of search, category, sort and page. */
export function listHref({
  q,
  category,
  sort,
  page,
}: {
  q?: string;
  category?: string;
  sort?: Sort;
  page?: number;
}) {
  const query = new URLSearchParams({
    ...(q && { q }),
    ...(category && { category }),
    ...(sort && sort !== "newest" && { sort }),
    ...(page && page > 1 && { page: String(page) }),
  }).toString();
  return query ? `/blog?${query}` : "/blog";
}
