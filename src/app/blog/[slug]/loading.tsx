// Shaped like the post page.
import { Line, LoadingMain } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <LoadingMain className="max-w-3xl">
      <div className="text-sm">
        <Line className="w-56" />
      </div>
      <div className="mt-4 text-4xl leading-tight">
        <Line />
        <Line className="w-2/3" />
        <div className="sm:hidden">
          <Line className="w-1/2" />
        </div>
      </div>
      <div className="mt-4 text-lg">
        <Line />
        <Line className="w-3/4" />
        <div className="sm:hidden">
          <Line />
          <Line className="w-1/2" />
        </div>
      </div>
      <div className="mt-4 text-sm">
        <Line className="w-48" />
      </div>
      <div className="mt-8 aspect-[1200/630] w-full rounded-lg bg-line" />
      <div className="mt-10 space-y-2 border-l border-line pl-4 text-sm">
        <Line className="w-40" />
        <Line className="w-52" />
        <Line className="w-36" />
      </div>
      <div className="mt-10 leading-7">
        <Line />
        <Line />
        <Line className="w-5/6" />
      </div>
    </LoadingMain>
  );
}
