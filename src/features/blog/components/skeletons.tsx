// Grey versions of the post cards. Keep the classes the same as the real
// components (post-list.tsx, featured-posts.tsx) so nothing jumps on load.
import { Line } from "@/components/ui/skeleton";
import { POSTS_PER_PAGE } from "@/config/site";

const image = "aspect-[1200/630] w-full rounded-lg bg-line";

export function PostListSkeleton({ count = POSTS_PER_PAGE }) {
  return (
    <ul aria-hidden className="divide-y divide-line">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
            <div className={`${image} sm:order-last sm:w-52 sm:shrink-0`} />
            <div className="w-full max-w-xl">
              <div className="text-xl leading-snug sm:text-2xl">
                <Line className="w-4/5" />
                <div className="sm:hidden">
                  <Line className="w-1/2" />
                </div>
              </div>
              <div className="mt-3 mb-4 leading-relaxed">
                <Line />
                <Line className="w-2/3" />
                <div className="sm:hidden">
                  <Line className="w-1/2" />
                </div>
              </div>
              <div className="text-sm">
                <Line className="w-56" />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function FeaturedPostsSkeleton() {
  return (
    <ul aria-hidden className="grid gap-10 md:grid-cols-3 md:gap-8">
      {[0, 1, 2].map((i) => (
        <li key={i}>
          <div className={`${image} mb-4`} />
          <div className="mb-3 text-xl leading-snug">
            <Line />
            <Line className="w-2/3" />
          </div>
          <div className="text-sm">
            <Line className="w-52" />
          </div>
        </li>
      ))}
    </ul>
  );
}
