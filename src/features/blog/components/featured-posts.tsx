import Image from "next/image";
import Link from "next/link";
import { Lift } from "@/components/ui/lift";
import type { PostSummary } from "../types";
import { PostMeta } from "./post-meta";

export function FeaturedPosts({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
      {posts.map((post) => (
        <li key={post.id}>
          <Lift className="relative">
            {post.eyecatch && (
              <Image
                src={post.eyecatch.url}
                width={post.eyecatch.width}
                height={post.eyecatch.height}
                alt=""
                preload
                sizes="(min-width: 768px) 320px, 100vw"
                className="mb-4 aspect-[1200/630] w-full rounded-lg object-cover"
              />
            )}
            <h3 className="mb-3 font-display text-xl leading-snug font-bold tracking-tight text-balance">
              <Link
                href={`/blog/${post.id}`}
                className="after:absolute after:inset-0 hover:underline"
              >
                {post.title}
              </Link>
            </h3>
            <PostMeta post={post} />
          </Lift>
        </li>
      ))}
    </ul>
  );
}
