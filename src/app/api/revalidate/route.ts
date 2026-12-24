import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { env } from "@/config/env";
/**
 * [JASON WRITES]
 * TODO: the microCMS webhook calls this after content changes.
 * - Verify the `X-MICROCMS-Signature` header: HMAC-SHA256 (hex) of the RAW
 *   request body, keyed with env.webhookSecret. Reject anything else with 401.
 *   Compare in a way that doesn't leak timing.
 * - The JSON body has `api` (endpoint name) and `id` (content id, or null for
 *   object APIs).
 * - Revalidate the matching cache tags so the next visit gets fresh data.
 *   Tags in use: "posts", "categories", "authors", "tags", "site-settings",
 *   plus whatever you pick for a single post.
 *
 * Look at: node:crypto, and revalidateTag in
 * node_modules/next/dist/docs/app/api-reference/functions/revalidateTag.md
 */
export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("X-MICROCMS-Signature");

  const expected = createHmac("sha256", env.webhookSecret)
    .update(body)
    .digest("hex");

  const a = Buffer.from(signature ?? "");
  const b = Buffer.from(expected);

  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return new Response("Wrong stamp", { status: 401 });
  }

  const { api, id } = JSON.parse(body) as { api: string; id: string | null };

  const tag = api === "blogs" ? "posts" : api;
  revalidateTag(tag, { expire: 0 });

  if (id) revalidateTag(id, { expire: 0 });

  return new Response(`Refreshed ${tag}`);
}
