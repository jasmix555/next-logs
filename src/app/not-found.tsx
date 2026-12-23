import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";

export default function NotFound() {
  return (
    <PageShell title="Page not found">
      <Link href="/blog" className="underline">
        Browse all posts
      </Link>
    </PageShell>
  );
}
