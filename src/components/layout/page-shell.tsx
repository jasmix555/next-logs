export function PageShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16">
      <h1 className="font-display text-4xl font-bold tracking-tight text-balance">
        {title}
      </h1>
      {description && <p className="mt-3 max-w-xl text-muted">{description}</p>}
      <div className="mt-8">{children}</div>
    </main>
  );
}
