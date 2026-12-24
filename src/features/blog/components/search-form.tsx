import Form from "next/form";

// A GET form: submitting puts ?q= in the URL, so results can be shared.
export function SearchForm({
  query,
  category,
  sort,
}: {
  query?: string;
  category?: string;
  sort?: string | string[];
}) {
  return (
    <Form action="/blog" className="flex gap-2">
      {/* keep the chosen filter and sort when searching */}
      {category && <input type="hidden" name="category" value={category} />}
      {typeof sort === "string" && (
        <input type="hidden" name="sort" value={sort} />
      )}
      <input
        type="search"
        name="q"
        defaultValue={query}
        key={query}
        aria-label="Search posts"
        placeholder="Search posts"
        className="w-full max-w-sm rounded-lg border border-line px-3 py-2"
      />
      <button className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background">
        Search
      </button>
    </Form>
  );
}
