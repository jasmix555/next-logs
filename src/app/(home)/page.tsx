import Link from "next/link";
import {
  FeaturedPosts,
  getPosts,
  getSiteSettings,
  PostList,
} from "@/features/blog";

export default async function HomePage() {
  const [settings, latest] = await Promise.all([getSiteSettings(), getPosts()]);
  const featuredIds = settings.featuredPosts?.map((post) => post.id) ?? [];
  const featured = featuredIds.length
    ? (await getPosts({ ids: featuredIds })).contents
    : [];

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
      <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        {settings.heroTitle}
      </h1>
      {settings.heroText && (
        <p className="mt-4 max-w-xl text-lg text-muted">{settings.heroText}</p>
      )}

      {featured.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-sm font-semibold">Featured</h2>
          <FeaturedPosts posts={featured} />
        </section>
      )}

      <section className="mt-16">
        <h2 className="border-b border-line pb-4 text-sm font-semibold">
          Latest
        </h2>
        <PostList posts={latest.contents} />
        <Link href="/blog" className="text-sm font-medium underline">
          All posts
        </Link>
      </section>
    </main>
  );
}
