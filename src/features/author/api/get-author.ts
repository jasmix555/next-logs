import { cacheLife, cacheTag } from "next/cache";
import { microcmsGetById } from "@/lib/microcms/client";
import type { Author } from "../types";

export async function getAuthor(id: string): Promise<Author | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("authors");
  return microcmsGetById<Author>("authors", id);
}
