import { Skeleton } from "@/components/common/Skeleton";

/** Placeholder matching BlogCard (cover, meta, title, excerpt) so the grid holds its shape while posts load. */
export default function BlogCardSkeleton() {
  return (
    <div className="flex h-full flex-col">
      <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
      <Skeleton className="mt-5 h-3.5 w-40" />
      <div className="mt-3 space-y-2">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-2/3" />
      </div>
    </div>
  );
}
