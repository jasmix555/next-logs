import { cacheLife, cacheTag } from "next/cache";
import { microcmsGetById } from "@/lib/microcms/client";
import type { Category } from "../types";

export async function getCategory(id: string): Promise<Category | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return microcmsGetById<Category>("categories", id);
}
