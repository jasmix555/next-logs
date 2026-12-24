import Image from "next/image";
import Link from "next/link";
import { Lift } from "@/components/ui/lift";
import type { PostSummary } from "../types";
import { PostMeta } from "./post-meta";

export function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return <p className="py-8 text-muted">No posts here yet.</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {posts.map((post) => (
        <li key={post.id} className="py-8">
          <Lift>
            <article className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
              {post.eyecatch && (
                <Image
                  src={post.eyecatch.url}
                  width={post.eyecatch.width}
                  height={post.eyecatch.height}
                  alt="" // decorative: the title says what the post is
                  sizes="(min-width: 640px) 208px, 100vw"
                  className="aspect-[1200/630] w-full rounded-lg object-cover sm:order-last sm:w-52 sm:shrink-0"
                />
              )}
              <div className="max-w-xl">
                <h3 className="font-display text-xl leading-snug font-bold tracking-tight text-balance sm:text-2xl">
                  <Link
                    href={`/blog/${post.id}`}
                    className="after:absolute after:inset-0 hover:underline"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 mb-4 leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <PostMeta post={post} />
              </div>
            </article>
          </Lift>
        </li>
      ))}
    </ul>
  );
}
