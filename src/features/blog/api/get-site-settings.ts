import { cacheLife, cacheTag } from "next/cache";
import { microcmsGet } from "@/lib/microcms/client";
import type { SiteSettings } from "../types";

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag("site-settings");
  return microcmsGet<SiteSettings>("site-settings");
}
