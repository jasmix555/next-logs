import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { Pagination } from "@/components/ui/pagination";
import { getPostsByCategory, PostList } from "@/features/blog";
import { getCategory } from "@/features/category";
import { toPageNumber } from "@/lib/page-number";

export async function generateMetadata({
  params,
}: PageProps<"/category/[id]">): Promise<Metadata> {
  const category = await getCategory((await params).id);
  return { title: category?.name, description: category?.description };
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps<"/category/[id]">) {
  const category = await getCategory((await params).id);
  if (!category) notFound();
  const page = toPageNumber((await searchParams).page);
  const { contents, totalCount, limit } = await getPostsByCategory(
    category.id,
    page,
  );

  return (
    <PageShell title={category.name} description={category.description}>
      <PostList posts={contents} />
      <Pagination
        page={page}
        totalPages={Math.ceil(totalCount / limit)}
        hrefFor={(n) => `/category/${category.id}?page=${n}`}
      />
    </PageShell>
  );
}
