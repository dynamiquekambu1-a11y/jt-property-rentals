import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { Property } from '../lib/types'
import MediaGallery from '../components/MediaGallery'
import { buildWhatsAppLink } from '../lib/whatsapp'

export default function PropertyDetails() {
  const { id } = useParams()
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [enquirySent, setEnquirySent] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (!id) return
    supabase
      .from('properties')
      .select('*, property_media(*)')
      .eq('id', id)
      .eq('status', 'published')
      .maybeSingle()
      .then(({ data }) => {
        setProperty(data as Property | null)
        setLoading(false)
        if (data) {
          document.title = `${data.title} in ${data.suburb} | JT Property Rentals`
        }
      })
  }, [id])

  async function handleEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!property) return
    setSending(true)
    const form = new FormData(e.currentTarget)
    await supabase.from('enquiries').insert({
      property_id: property.id,
      full_name: form.get('full_name'),
      phone: form.get('phone'),
      email: form.get('email'),
      message: form.get('message'),
    })
    setSending(false)
    setEnquirySent(true)
  }

  if (loading) return <div className="min-h-[50vh] flex items-center justify-center text-slate-400">Loading…</div>
  if (!property)
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-center px-5">
        <p className="text-slate-500">This property could not be found — it may have been removed or unpublished.</p>
        <Link to="/find" className="text-brand-600 font-semibold">
          Browse other properties
        </Link>
      </div>
    )

  const features = [
    property.bedrooms ? `🛏 ${property.bedrooms} Bedroom${property.bedrooms > 1 ? 's' : ''}` : null,
    property.bathrooms ? `🚿 ${property.bathrooms} Bathroom${property.bathrooms > 1 ? 's' : ''}` : null,
    property.parking_available ? '🚗 Parking' : null,
    property.wifi_available ? '📶 Wi-Fi' : null,
    property.security_features ? '🔐 Security' : null,
    property.student_friendly ? '🎓 Student Friendly' : null,
  ].filter(Boolean) as string[]

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-2">
        📍 {property.suburb}, {property.city}
      </div>
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-6">{property.title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10">
        <div>
          <MediaGallery media={property.property_media ?? []} />

          <div className="flex flex-wrap gap-5 my-8">
            {features.map((f) => (
              <span key={f} className="text-sm text-navy">
                {f}
              </span>
            ))}
          </div>

          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-2">Description</div>
          <p className="text-slate-600 leading-relaxed max-w-xl">{property.description || 'No description provided yet.'}</p>
        </div>

        <div>
          <div className="bg-navy text-white rounded-2xl p-7 mb-6">
            <div className="font-mono-brand text-2xl font-bold text-brand-400">
              R{Number(property.monthly_rent).toLocaleString()} <span className="text-sm text-white/60 font-sans">/ month</span>
            </div>
            <dl className="grid grid-cols-2 gap-y-3 text-sm mt-5">
              <dt className="text-white/55">Deposit</dt>
              <dd className="text-right">{property.deposit ? `R${Number(property.deposit).toLocaleString()}` : '—'}</dd>
              <dt className="text-white/55">Available from</dt>
              <dd className="text-right">{property.available_date ?? 'On request'}</dd>
              <dt className="text-white/55">Lease period</dt>
              <dd className="text-right">{property.lease_period ?? '—'}</dd>
              <dt className="text-white/55">Type</dt>
              <dd className="text-right">{property.property_type}</dd>
            </dl>
            <div className="flex flex-col gap-2.5 mt-6">
              <a
                href="#enquire"
                className="bg-brand-600 hover:bg-brand-500 text-white text-center font-bold text-sm py-3.5 rounded-full transition"
              >
                Enquire About This Property
              </a>
              <Link
                to={`/apply?property=${property.id}`}
                className="border border-white/40 hover:border-white text-center text-white font-bold text-sm py-3.5 rounded-full transition"
              >
                Apply For This Property
              </Link>
              <a
                href={buildWhatsAppLink(property.title, property.suburb)}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/40 hover:border-white text-center text-white font-bold text-sm py-3.5 rounded-full transition"
              >
                WhatsApp JT
              </a>
            </div>
          </div>

          <div id="enquire" className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="font-display font-bold mb-4">Send an enquiry</h3>
            {enquirySent ? (
              <p className="text-sm bg-brand-50 border border-brand-400 rounded-xl p-4 text-navy">
                Thank you — your enquiry has been sent. JT Property Rentals will be in touch.
              </p>
            ) : (
              <form onSubmit={handleEnquiry} className="space-y-3">
                <input name="full_name" required placeholder="Full name" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm" />
                <input name="phone" required placeholder="Phone number" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm" />
                <input name="email" required type="email" placeholder="Email" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm" />
                <textarea name="message" rows={3} placeholder="Your message" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm" />
                <button
                  disabled={sending}
                  className="w-full bg-navy text-white font-bold text-sm py-3 rounded-full disabled:opacity-50"
                >
                  {sending ? 'Sending…' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
