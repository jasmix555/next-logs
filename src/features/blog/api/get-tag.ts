import { cacheLife, cacheTag } from "next/cache";
import { microcmsGetById } from "@/lib/microcms/client";
import type { Tag } from "../types";

export async function getTag(id: string): Promise<Tag | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("tags");
  return microcmsGetById<Tag>("tags", id);
}
