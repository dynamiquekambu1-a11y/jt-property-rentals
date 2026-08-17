import { Link } from 'react-router-dom'
import { buildWhatsAppLink } from '../lib/whatsapp'

const PHONE = import.meta.env.VITE_JT_PHONE_DISPLAY as string
const EMAIL = import.meta.env.VITE_JT_EMAIL as string
const TIKTOK = import.meta.env.VITE_JT_TIKTOK_URL as string

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">Get In Touch</div>
      <h1 className="font-display font-bold text-3xl md:text-5xl mb-2">JT Property Rentals</h1>
      <p className="text-slate-500">Pietermaritzburg, KwaZulu-Natal</p>

      <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 my-10">
        <div className="bg-white p-7">
          <h3 className="font-display font-bold mb-2">Students</h3>
          <p className="text-sm text-slate-500 mb-4">Looking for accommodation?</p>
          <Link to="/find" className="text-sm font-bold border border-brand-600 text-brand-600 rounded-full px-5 py-2.5 inline-block hover:bg-brand-50 transition">
            Find Accommodation
          </Link>
        </div>
        <div className="bg-white p-7">
          <h3 className="font-display font-bold mb-2">Landlords</h3>
          <p className="text-sm text-slate-500 mb-4">Want to advertise your property?</p>
          <Link to="/list-property" className="text-sm font-bold border border-brand-600 text-brand-600 rounded-full px-5 py-2.5 inline-block hover:bg-brand-50 transition">
            List Your Property
          </Link>
        </div>
        <div className="bg-white p-7">
          <h3 className="font-display font-bold mb-2">General Enquiries</h3>
          <p className="text-sm text-slate-500 mb-4">Reach the JT Property Rentals team directly.</p>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold border border-brand-600 text-brand-600 rounded-full px-5 py-2.5 inline-block hover:bg-brand-50 transition"
          >
            WhatsApp JT
          </a>
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-x-5 gap-y-3.5 text-sm max-w-lg">
        <dt className="font-mono-brand text-xs uppercase tracking-wide text-slate-400">Phone</dt>
        <dd>{PHONE || '[JT Phone Number]'}</dd>
        <dt className="font-mono-brand text-xs uppercase tracking-wide text-slate-400">WhatsApp</dt>
        <dd>{PHONE || '[JT WhatsApp Number]'}</dd>
        <dt className="font-mono-brand text-xs uppercase tracking-wide text-slate-400">Email</dt>
        <dd>
          <a href={`mailto:${EMAIL}`} className="text-brand-600 hover:underline">
            {EMAIL || '[JT Email Address]'}
          </a>
        </dd>
        <dt className="font-mono-brand text-xs uppercase tracking-wide text-slate-400">TikTok</dt>
        <dd>
          <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
            {TIKTOK || '[JT TikTok Account]'}
          </a>
        </dd>
      </dl>
    </div>
  )
}
