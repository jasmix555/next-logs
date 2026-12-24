/**
 * One grey "line of text". It is exactly one line-height tall (`1lh`), so put it
 * inside the same text classes as the real content and the spacing matches.
 */
export function Line({ className = "w-full" }: { className?: string }) {
  return (
    <span aria-hidden className="flex h-[1lh] items-center">
      <span className={`h-[0.75em] rounded bg-line ${className}`} />
    </span>
  );
}

export function LoadingMain({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <main
      aria-busy="true"
      className={`mx-auto w-full animate-pulse px-6 py-12 motion-reduce:animate-none sm:py-16 ${className}`}
    >
      <p className="sr-only">Loading…</p>
      {children}
    </main>
  );
}
