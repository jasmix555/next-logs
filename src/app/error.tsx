"use client"; // required: error boundaries need state in the browser

import { PageShell } from "@/components/layout/page-shell";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <PageShell title="Something went wrong">
      <button onClick={() => retry()} className="underline">
        Try again
      </button>
    </PageShell>
  );
}
