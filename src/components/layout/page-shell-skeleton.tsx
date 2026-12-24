// Grey version of PageShell plus its post list, for category, tag and author.
import { Line, LoadingMain } from "@/components/ui/skeleton";

export function PageShellSkeleton({
  description = false,
  children,
}: {
  description?: boolean;
  children: React.ReactNode;
}) {
  return (
    <LoadingMain className="max-w-5xl">
      <div className="text-4xl">
        <Line className="w-64" />
      </div>
      {description && (
        <div className="mt-3 max-w-xl">
          <Line />
        </div>
      )}
      <div className="mt-8">{children}</div>
    </LoadingMain>
  );
}
