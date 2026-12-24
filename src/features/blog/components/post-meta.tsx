import Link from "next/link";
import type { PostSummary } from "../types";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "Asia/Tokyo",
});

export function PostMeta({ post }: { post: PostSummary }) {
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
      <Link
        href={`/category/${post.category.id}`}
        className="relative z-10 font-medium text-foreground hover:underline"
      >
        {post.category.name}
      </Link>
      {post.publishedAt && (
        <time dateTime={post.publishedAt}>
          {dateFormat.format(new Date(post.publishedAt))}
        </time>
      )}
      <span>{post.readingTime} min read</span>
    </p>
  );
}
