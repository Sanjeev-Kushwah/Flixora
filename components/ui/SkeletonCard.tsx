export default function SkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden bg-onyx-900 border border-white/5 flex-shrink-0 w-[180px] md:w-[200px]">
      {/* Poster */}
      <div className="aspect-[2/3] shimmer-bg" />
      {/* Info */}
      <div className="p-3 space-y-2">
        <div className="h-3 rounded shimmer-bg w-4/5" />
        <div className="h-2.5 rounded shimmer-bg w-3/5" />
        <div className="flex gap-2 mt-2">
          <div className="h-5 rounded-full shimmer-bg w-12" />
          <div className="h-5 rounded-full shimmer-bg w-10" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex gap-4 overflow-hidden py-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: 10 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
