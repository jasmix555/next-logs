import type { Post, PostSummary } from "../types";
import { getPosts } from "./get-posts";

/** Hand-picked posts, or up to 3 others from the same category. */
export async function getRelatedPosts(post: Post): Promise<PostSummary[]> {
  const picked = post.relatedPosts?.map((related) => related.id) ?? [];
  const { contents } = await getPosts(
    picked.length > 0
      ? { ids: picked }
      : {
          filters: `category[equals]${post.category.id}[and]id[not_equals]${post.id}`,
          limit: 3,
        },
  );
  return contents;
}
