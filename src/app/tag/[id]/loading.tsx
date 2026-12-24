import { PageShellSkeleton } from "@/components/layout/page-shell-skeleton";
import { PostListSkeleton } from "@/features/blog";

export default function Loading() {
  return (
    <PageShellSkeleton>
      <PostListSkeleton count={3} />
    </PageShellSkeleton>
  );
}
