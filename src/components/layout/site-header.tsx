import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight"
        >
          Next Logs
        </Link>
        <Link href="/blog" className="text-sm font-medium hover:underline">
          All posts
        </Link>
      </nav>
    </header>
  );
}
