import { Link } from 'react-router-dom'
import type { Property } from '../lib/types'

export default function PropertyCard({ property }: { property: Property }) {
  const media = [...(property.property_media ?? [])].sort((a, b) => a.sort_order - b.sort_order)
  const primary = media[0]
  const isVideo = primary?.media_type === 'video'
  const cover = isVideo ? primary?.thumbnail_url : primary?.media_url

  const featurePills = [
    property.bedrooms ? `${property.bedrooms} Bed${property.bedrooms > 1 ? 's' : ''}` : null,
    property.bathrooms ? `${property.bathrooms} Bath${property.bathrooms > 1 ? 's' : ''}` : null,
    property.parking_available ? 'Parking' : null,
    property.wifi_available ? 'Wi-Fi' : null,
    property.student_friendly ? 'Student Friendly' : null,
  ].filter(Boolean) as string[]

  return (
    <Link
      to={`/property/${property.id}`}
      className="block bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-navy/10 hover:-translate-y-0.5 transition"
    >
      <div className="relative h-56 bg-slate-100">
        {cover ? (
          <img src={cover} alt={property.title} loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">No photo yet</div>
        )}
        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-navy/55 backdrop-blur flex items-center justify-center text-white">▶</div>
          </div>
        )}
        <div className="absolute left-3 bottom-3 bg-white text-brand-700 font-mono-brand font-bold text-sm px-3 py-1.5 rounded-full shadow">
          R{Number(property.monthly_rent).toLocaleString()} / month
        </div>
      </div>

      <div className="p-4">
        <div className="font-mono-brand text-xs text-brand-600 mb-1.5">📍 {property.suburb}, {property.city}</div>
        <h3 className="font-display font-bold text-lg mb-2">{property.title}</h3>
        <div className="flex flex-wrap gap-1.5">
          {featurePills.map((f) => (
            <span key={f} className="text-xs bg-brand-50 text-brand-700 px-2.5 py-1 rounded-full">
              {f}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
