import { microcmsGetById } from "@/lib/microcms/client";
import type { Post } from "../types";
import { cacheLife, cacheTag } from "next/cache";

/**
 * [JASON WRITES]
 * TODO: fetch one post from the `blogs` API. The content id is the slug.
 * - Return null when it doesn't exist, so the page can show a 404.
 *   Any other failure must still throw.
 * - When `draftKey` is given, pass it to microCMS as the `draftKey` query
 *   parameter, so preview shows the unpublished version.
 * - Cache it, with a tag that lets the webhook refresh just this post.
 * - `slug` comes from the URL. Don't trust it.
 *
 * Look at: src/lib/microcms/client.ts and ./get-tag.ts
 */

export async function getPostBySlug(
  slug: string,
  draftKey?: string,
): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(slug);
  return microcmsGetById<Post>("blogs", slug, { draftKey });
}
