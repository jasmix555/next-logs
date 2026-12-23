import type { MicroCMSList } from "@/lib/microcms/types";
import type { PostSummary } from "../types";
import { getPosts } from "./get-posts";

/**
 * [JASON WRITES]
 * TODO: return one page (1-based) of the posts in a category, newest first.
 * - POSTS_PER_PAGE items per page.
 * - Ask only for the fields PostSummary has.
 * - Cache it, with the tag the other post lists use.
 *
 * Look at: the microCMS docs for `filters`, `offset` and `fields`.
 */
export async function getPostsByCategory(
  categoryId: string,
  page: number,
): Promise<MicroCMSList<PostSummary>> {
  return getPosts({
    page: page,
    filters: `category[equals]${categoryId}`,
  });
}
