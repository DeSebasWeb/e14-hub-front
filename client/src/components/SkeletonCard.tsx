export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-lg border border-gray-100 bg-white p-6 shadow-card">
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-20 rounded bg-gray-200" />
          <div className="h-6 w-28 rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
