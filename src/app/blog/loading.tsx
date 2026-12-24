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
        <PostListSkeleton />
      </div>
    </LoadingMain>
  );
}
