import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Pagination } from "@/components/ui/pagination";
import { getPosts, PostList, SearchForm } from "@/features/blog";
import { toPageNumber } from "@/lib/page-number";

export const metadata: Metadata = { title: "All posts" };

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.slice(0, 100) : undefined;
  const page = toPageNumber(params.page);
  const { contents, totalCount, limit } = await getPosts({ page, q });

  return (
    <PageShell title={q ? `Results for “${q}”` : "All posts"}>
      <SearchForm query={q} />
      <PostList posts={contents} />
      <Pagination
        page={page}
        totalPages={Math.ceil(totalCount / limit)}
        hrefFor={(n) =>
          `/blog?${new URLSearchParams({ ...(q && { q }), page: String(n) })}`
        }
      />
    </PageShell>
  );
}
