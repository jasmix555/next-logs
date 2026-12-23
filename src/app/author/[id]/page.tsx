import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { Pagination } from "@/components/ui/pagination";
import { getAuthor } from "@/features/author";
import { getPosts, PostList } from "@/features/blog";
import { toPageNumber } from "@/lib/page-number";

export async function generateMetadata({
  params,
}: PageProps<"/author/[id]">): Promise<Metadata> {
  const author = await getAuthor((await params).id);
  return { title: author?.name, description: author?.bio };
}

export default async function AuthorPage({
  params,
  searchParams,
}: PageProps<"/author/[id]">) {
  const author = await getAuthor((await params).id);
  if (!author) notFound();
  const page = toPageNumber((await searchParams).page);
  const { contents, totalCount, limit } = await getPosts({
    page,
    filters: `author[equals]${author.id}`,
  });

  return (
    <PageShell
      title={author.name}
      description={`${author.role}. ${author.bio}`}
    >
      <PostList posts={contents} />
      <Pagination
        page={page}
        totalPages={Math.ceil(totalCount / limit)}
        hrefFor={(n) => `/author/${author.id}?page=${n}`}
      />
    </PageShell>
  );
}
