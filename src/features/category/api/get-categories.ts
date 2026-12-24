import { cacheLife, cacheTag } from "next/cache";
import { microcmsGet } from "@/lib/microcms/client";
import type { MicroCMSList } from "@/lib/microcms/types";
import type { Category } from "../types";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  const { contents } = await microcmsGet<MicroCMSList<Category>>("categories", {
    orders: "displayOrder",
    limit: 20,
  });
  return contents;
}
