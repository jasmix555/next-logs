import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Pagination } from "@/components/ui/pagination";
import {
  FilterBar,
  getPosts,
  listHref,
  PostList,
  SearchForm,
  sorts,
  toSort,
} from "@/features/blog";
import { getCategories } from "@/features/category";
import { toPageNumber } from "@/lib/page-number";

export const metadata: Metadata = { title: "All posts" };

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.slice(0, 100) : undefined;
  const page = toPageNumber(params.page);
  const sort = toSort(params.sort);
  const categories = await getCategories();
  // Only a category that exists may reach the microCMS filter.
  const category = categories.find((c) => c.id === params.category)?.id;
  const { contents, totalCount, limit } = await getPosts({
    page,
    q,
    orders: sorts[sort].orders,
    ...(category && { filters: `category[equals]${category}` }),
  });

  return (
    <PageShell title={q ? `Results for “${q}”` : "All posts"}>
      <SearchForm query={q} category={category} sort={params.sort && sort} />
      <FilterBar
        categories={categories}
        category={category}
        sort={sort}
        q={q}
      />
      <PostList posts={contents} />
      <Pagination
        page={page}
        totalPages={Math.ceil(totalCount / limit)}
        hrefFor={(n) => listHref({ q, category, sort, page: n })}
      />
    </PageShell>
  );
}
