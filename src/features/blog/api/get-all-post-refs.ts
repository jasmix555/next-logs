import { cacheLife, cacheTag } from "next/cache";
import { microcmsGet } from "@/lib/microcms/client";
import type { MicroCMSList } from "@/lib/microcms/types";
import type { Post } from "../types";

type PostRef = Pick<Post, "id" | "updatedAt" | "category" | "tags" | "author">;

// ponytail: one request, so 100 posts at most. Page through when you pass that.
export async function getAllPostRefs(): Promise<PostRef[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const { contents } = await microcmsGet<MicroCMSList<PostRef>>("blogs", {
    fields: "id,updatedAt,category,tags,author",
    limit: 100,
  });
  return contents;
}
