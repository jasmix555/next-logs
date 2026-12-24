import { LoadingMain } from "@/components/ui/skeleton";
import { PostListSkeleton, SearchForm } from "@/features/blog";

export default function Loading() {
  return (
    <LoadingMain className="max-w-5xl">
      <h1 className="font-display text-4xl font-bold tracking-tight">
        All posts
      </h1>
      <div className="mt-8">
        <SearchForm />
        {/* same height as the filter and sort buttons */}
        <div aria-hidden className="mt-6 space-y-3">
          <div className="h-[106px] rounded-lg bg-line sm:h-[30px]" />
          <div className="h-[30px] w-72 rounded-lg bg-line" />
        </div>
        <PostListSkeleton />
      </div>
    </LoadingMain>
  );
}
