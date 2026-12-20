import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

export function ProfileSkeleton() {
  return (
    <>
      <div className="flex justify-center">
        <SkeletonLoader className="size-37.5 rounded-full" />
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <SkeletonLoader className="h-6 w-40" />
        <SkeletonLoader className="h-5 w-2/3" />
        <SkeletonLoader className="mt-3 h-6 w-40" />
        <SkeletonLoader className="h-5 w-2/3" />
        <SkeletonLoader className="mt-6 h-12 w-full" />
      </div>
    </>
  );
}