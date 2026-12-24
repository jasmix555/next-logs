import { cacheLife, cacheTag } from "next/cache";
import { POSTS_PER_PAGE } from "@/config/site";
import { microcmsGet } from "@/lib/microcms/client";
import type { MicroCMSList } from "@/lib/microcms/types";
import type { PostSummary } from "../types";

type Options = {
  page?: number;
  limit?: number;
  q?: string;
  filters?: string;
  ids?: string[];
  orders?: string;
};

// The arguments are part of the cache key: each combination is cached separately.
export async function getPosts({
  page = 1,
  limit = POSTS_PER_PAGE,
  q,
  filters,
  ids,
  orders = "-publishedAt",
}: Options = {}): Promise<MicroCMSList<PostSummary>> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  return microcmsGet<MicroCMSList<PostSummary>>("blogs", {
    fields: "id,title,excerpt,category,eyecatch,publishedAt,readingTime",
    orders,
    limit,
    offset: (page - 1) * limit,
    ...(q && { q }),
    ...(filters && { filters }),
    ...(ids && { ids: ids.join(",") }),
  });
}
