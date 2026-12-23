import type { Metadata } from "next";
import { cookies, draftMode } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BodyRenderer,
  getPostBySlug,
  getRelatedPosts,
  getSiteSettings,
  PostList,
  PostMeta,
  prepareBody,
  TableOfContents,
} from "@/features/blog";

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  if (!post) return {};
  const title = post.seo?.metaTitle || post.title;
  const description = post.seo?.metaDescription || post.excerpt;
  const image =
    post.seo?.ogImage ??
    post.eyecatch ??
    (await getSiteSettings()).defaultOgImage;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images: image && [image],
    },
    robots: post.seo?.noindex ? { index: false } : undefined,
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const { isEnabled: isPreview } = await draftMode();
  // Cookies are only read in preview, so normal visits stay cacheable.
  const draftKey = isPreview
    ? (await cookies()).get("draftKey")?.value
    : undefined;
  const post = await getPostBySlug(slug, draftKey);
  if (!post) notFound();

  const { body, toc } = prepareBody(post.body);
  const related = await getRelatedPosts(post);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12 sm:py-16">
      {isPreview && (
        <form
          action="/api/draft/disable"
          method="post"
          className="mb-8 flex items-center justify-between rounded-lg border border-line px-4 py-3 text-sm"
        >
          <span>You are previewing a draft.</span>
          <button className="font-medium underline">Exit preview</button>
        </form>
      )}
      <article>
        <PostMeta post={post} />
        <h1 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-muted">{post.excerpt}</p>
        <p className="mt-4 text-sm">
          <Link
            href={`/author/${post.author.id}`}
            className="font-medium hover:underline"
          >
            {post.author.name}
          </Link>
          <span className="ml-3 text-muted">{post.author.role}</span>
        </p>
        {post.eyecatch && (
          <Image
            src={post.eyecatch.url}
            width={post.eyecatch.width}
            height={post.eyecatch.height}
            alt=""
            preload
            sizes="(min-width: 768px) 720px, 100vw"
            className="mt-8 w-full rounded-lg"
          />
        )}
        <div className="mt-10">
          <TableOfContents items={toc} />
        </div>
        <div className="mt-10">
          <BodyRenderer blocks={body} />
        </div>
        <ul className="mt-12 flex flex-wrap gap-2 text-sm">
          {post.tags?.map((tag) => (
            <li key={tag.id}>
              <Link
                href={`/tag/${tag.id}`}
                className="block rounded-full border border-line px-3 py-1 hover:bg-line"
              >
                {tag.name}
              </Link>
            </li>
          ))}
        </ul>
      </article>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="border-b border-line pb-4 text-sm font-semibold">
            Related
          </h2>
          <PostList posts={related} />
        </section>
      )}
    </main>
  );
}
