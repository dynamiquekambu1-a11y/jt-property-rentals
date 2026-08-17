import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import { FeedSkeletonGrid, EmptyState } from '../components/LoadingSkeleton'
import { useInfiniteProperties } from '../hooks/useInfiniteProperties'
import { useInView } from '../hooks/useInView'

export default function Home() {
  const { properties, loading, initialLoading, hasMore, loadMore } = useInfiniteProperties()
  const sentinelRef = useInView(loadMore, hasMore && !initialLoading)

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_15%_0%,#123d70,#08213e_60%)] text-white pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="font-mono-brand text-xs tracking-widest uppercase text-brand-400 mb-4">
            Pietermaritzburg · Student Accommodation
          </div>
          <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight max-w-2xl">
            Find your next home <span className="text-brand-400">in Pietermaritzburg.</span>
          </h1>
          <p className="text-white/80 max-w-md mt-4 mb-9">
            Student accommodation made simpler. Search for rooms, flats, apartments and student houses in convenient
            Pietermaritzburg locations.
          </p>
        </div>
        <div className="max-w-6xl mx-auto px-5 pb-4">
          <SearchBar />
          <p className="font-mono-brand text-xs uppercase tracking-wide text-white/50 mt-5">
            <b className="text-brand-400">Local</b> · <b className="text-brand-400">Student Focused</b> ·{' '}
            <b className="text-brand-400">Landlord Connected</b>
          </p>
        </div>
      </section>

      {/* LANDLORD STRIP */}
      <section className="bg-navy-700 py-10">
        <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-400 mb-2">Are you a landlord?</div>
            <h3 className="text-white font-display font-semibold text-lg max-w-lg">
              Get your student accommodation in front of people looking for a place to stay.
            </h3>
          </div>
          <Link to="/list-property" className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-6 py-3.5 rounded-full transition">
            List Your Property
          </Link>
        </div>
      </section>

      {/* FOR STUDENTS */}
      <section className="py-20 max-w-6xl mx-auto px-5">
        <div className="max-w-xl mb-12">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">For Students</div>
          <h2 className="font-display font-bold text-3xl md:text-4xl">Your next room could be here.</h2>
          <p className="text-slate-500 mt-3">
            Looking for student accommodation shouldn't be stressful. JT Property Rentals helps students discover
            rental accommodation in Pietermaritzburg and connect with landlords offering available properties.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {[
            ['📍', 'Location', 'Find accommodation in areas that suit your campus, transport and lifestyle.'],
            ['💰', 'Budget', 'Search according to what you can afford each month.'],
            ['🛏', 'Accommodation type', 'Rooms, shared accommodation, flats, apartments and student houses.'],
            ['📅', 'Availability', 'Find properties available for your required move-in period.'],
          ].map(([icon, title, text]) => (
            <div key={title} className="p-7 bg-white">
              <div className="text-2xl mb-3">{icon}</div>
              <h3 className="font-semibold mb-1.5">{title}</h3>
              <p className="text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROPERTY FEED — the heart of the homepage */}
      <section className="bg-brand-50 py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="max-w-xl mb-12">
            <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">Featured Listings</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl">Find a place that fits you.</h2>
          </div>

          {initialLoading ? (
            <FeedSkeletonGrid />
          ) : properties.length === 0 ? (
            <EmptyState title="No properties published yet" subtitle="Check back soon — JT is adding new listings regularly." />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {properties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
              <div ref={sentinelRef} className="h-4" />
              {loading && <p className="text-center text-sm text-slate-400 mt-8">Loading more properties…</p>}
              {!hasMore && !loading && (
                <p className="text-center text-sm text-slate-400 mt-10">You've reached the end.</p>
              )}
            </>
          )}

          <div className="text-center mt-12">
            <Link
              to="/find"
              className="inline-block border-2 border-navy text-navy font-bold text-sm px-7 py-3.5 rounded-full hover:bg-brand-100 transition"
            >
              View All Accommodation
            </Link>
          </div>
        </div>
      </section>

      {/* WHY JT */}
      <section className="bg-navy py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="max-w-xl mb-12">
            <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-400 mb-3">Why JT Property Rentals</div>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl">A local rental platform you can trust.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {[
              ['🏠', 'Local Knowledge', 'We focus on Pietermaritzburg and understand the local rental market.'],
              ['🎓', 'Student Focused', 'Our platform is designed specifically around the needs of students.'],
              ['🤝', 'Direct Landlord Connection', 'We connect students with landlords who have accommodation available.'],
              ['📸', 'Real Property Listings', 'Photos, videos, rental information and important accommodation details.'],
              ['🔎', 'Structured Applications', 'Students can submit their information directly through the platform.'],
              ['⭐', 'Trust First', 'A platform where students and landlords can confidently connect.'],
            ].map(([icon, title, text]) => (
              <div key={title} className="bg-navy-800 p-8">
                <div className="text-xl mb-3">{icon}</div>
                <h3 className="text-brand-400 text-sm font-bold uppercase tracking-wide mb-2">{title}</h3>
                <p className="text-white/65 text-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST & SAFETY */}
      <section className="py-20 max-w-6xl mx-auto px-5">
        <div className="max-w-xl mb-10">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">Trust &amp; Safety</div>
          <h2 className="font-display font-bold text-3xl md:text-4xl">Your trust matters to us.</h2>
        </div>
        <div className="bg-navy rounded-2xl p-8 md:p-10 flex gap-4 items-start border border-brand-500/40">
          <div className="text-brand-400 font-display text-2xl">!</div>
          <p className="text-white/85 text-sm">
            <strong>Important:</strong> Never pay a deposit for accommodation before you have properly verified the
            property, landlord and rental arrangements. JT does not guarantee that every application will be
            accepted or that every rental transaction will be successful — the landlord makes the final rental
            decision.
          </p>
        </div>
      </section>
    </div>
  )
}
