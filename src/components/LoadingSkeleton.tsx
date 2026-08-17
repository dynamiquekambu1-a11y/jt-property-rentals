export function PropertyCardSkeleton() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden animate-pulse">
      <div className="h-56 bg-slate-200" />
      <div className="p-4 space-y-2.5">
        <div className="h-3 w-24 bg-slate-200 rounded" />
        <div className="h-4 w-40 bg-slate-200 rounded" />
        <div className="h-3 w-32 bg-slate-200 rounded" />
      </div>
    </div>
  )
}

export function FeedSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <PropertyCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center py-16">
      <div className="text-3xl mb-3">🏠</div>
      <h3 className="font-display font-bold text-lg text-navy">{title}</h3>
      {subtitle && <p className="text-slate-500 text-sm mt-1.5">{subtitle}</p>}
    </div>
  )
}
