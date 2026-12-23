import { cookies, draftMode } from "next/headers";
import { NextResponse } from "next/server";

// POST, because it changes state: a link or prefetch can't trigger it.
export async function POST(request: Request) {
  (await draftMode()).disable();
  (await cookies()).delete("draftKey");
  // 303 makes the browser follow with a GET.
  return NextResponse.redirect(new URL("/", request.url), 303);
}
