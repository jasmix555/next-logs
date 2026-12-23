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
  return new Response("Not implemented", { status: 501 });
}
