// In the (home) folder so this shape only shows for the home page.
// The folder name in brackets is not part of the URL.
import { Line, LoadingMain } from "@/components/ui/skeleton";
import { FeaturedPostsSkeleton, PostListSkeleton } from "@/features/blog";

export default function Loading() {
  return (
    <LoadingMain className="max-w-5xl">
      <div className="max-w-3xl text-4xl sm:text-5xl">
        <Line />
        <Line className="w-3/4" />
        <div className="sm:hidden">
          <Line className="w-1/2" />
        </div>
      </div>
      <div className="mt-4 max-w-xl text-lg">
        <Line />
        <Line className="w-1/3" />
      </div>
      <section className="mt-16">
        <h2 className="mb-6 text-sm font-semibold">Featured</h2>
        <FeaturedPostsSkeleton />
      </section>
      <section className="mt-16">
        <h2 className="border-b border-line pb-4 text-sm font-semibold">
          Latest
        </h2>
        <PostListSkeleton count={3} />
      </section>
    </LoadingMain>
  );
}
