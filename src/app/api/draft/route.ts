import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "@/config/env";

// microCMS "screen preview" URL:
// /api/draft?secret=...&slug={CONTENT_ID}&draftKey={DRAFT_KEY}
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug") ?? "";
  const draftKey = searchParams.get("draftKey");

  // The slug check keeps the redirect on this site.
  if (
    searchParams.get("secret") !== env.previewSecret ||
    !/^[\w-]+$/.test(slug) ||
    !draftKey
  ) {
    return new Response("Invalid preview link", { status: 401 });
  }

  (await draftMode()).enable();
  (await cookies()).set("draftKey", draftKey, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  redirect(`/blog/${slug}`);
}
