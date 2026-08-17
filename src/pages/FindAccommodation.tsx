import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import Filters from '../components/Filters'
import { FeedSkeletonGrid, EmptyState } from '../components/LoadingSkeleton'
import { useInfiniteProperties, type PropertyFilters } from '../hooks/useInfiniteProperties'
import { useInView } from '../hooks/useInView'

export default function FindAccommodation() {
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState<PropertyFilters>({})

  useEffect(() => {
    const suburb = searchParams.get('suburb') ?? undefined
    const maxRent = searchParams.get('maxRent')
    const type = searchParams.get('type') ?? undefined
    setFilters({
      suburb: suburb || undefined,
      propertyType: type || undefined,
      maxRent: maxRent ? Number(maxRent) : undefined,
    })
  }, [searchParams])

  const { properties, loading, initialLoading, hasMore, loadMore } = useInfiniteProperties(filters)
  const sentinelRef = useInView(loadMore, hasMore && !initialLoading)

  return (
    <div>
      <section className="bg-navy py-12">
        <div className="max-w-6xl mx-auto px-5">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-400 mb-3">Find Accommodation</div>
          <h1 className="font-display font-bold text-white text-3xl md:text-4xl">Search Pietermaritzburg student accommodation.</h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
          <div className="order-2 md:order-1">
            <Filters filters={filters} onChange={setFilters} />
          </div>

          <div className="order-1 md:order-2">
            {initialLoading ? (
              <FeedSkeletonGrid />
            ) : properties.length === 0 ? (
              <EmptyState title="No properties match your search" subtitle="Try widening your filters or clearing them." />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {properties.map((p) => (
                    <PropertyCard key={p.id} property={p} />
                  ))}
                </div>
                <div ref={sentinelRef} className="h-4" />
                {loading && <p className="text-center text-sm text-slate-400 mt-8">Loading more properties…</p>}
                {!hasMore && !loading && <p className="text-center text-sm text-slate-400 mt-10">You've reached the end.</p>}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
