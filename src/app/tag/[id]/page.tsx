import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { Pagination } from "@/components/ui/pagination";
import { getPosts, getTag, PostList } from "@/features/blog";
import { toPageNumber } from "@/lib/page-number";

export async function generateMetadata({
  params,
}: PageProps<"/tag/[id]">): Promise<Metadata> {
  const tag = await getTag((await params).id);
  return { title: tag?.name };
}

export default async function TagPage({
  params,
  searchParams,
}: PageProps<"/tag/[id]">) {
  const tag = await getTag((await params).id);
  if (!tag) notFound();
  const page = toPageNumber((await searchParams).page);
  const { contents, totalCount, limit } = await getPosts({
    page,
    filters: `tags[contains]${tag.id}`,
  });

  return (
    <PageShell title={tag.name}>
      <PostList posts={contents} />
      <Pagination
        page={page}
        totalPages={Math.ceil(totalCount / limit)}
        hrefFor={(n) => `/tag/${tag.id}?page=${n}`}
      />
    </PageShell>
  );
}
