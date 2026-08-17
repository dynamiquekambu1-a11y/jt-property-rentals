import { useLocation } from 'react-router-dom'

const CONTENT: Record<string, { title: string; body: string }> = {
  '/terms': {
    title: 'Terms & Conditions',
    body: 'These terms govern your use of the JT Property Rentals platform. JT Property Rentals facilitates connections between students and landlords in Pietermaritzburg; it does not act as a letting agent unless separately agreed, and does not guarantee the outcome of any application or rental transaction. Replace this placeholder with your finalised terms before going live.',
  },
  '/privacy': {
    title: 'Privacy Policy',
    body: 'JT Property Rentals collects the personal information you provide through enquiry, application and property-listing forms in order to connect students and landlords. Replace this placeholder with your finalised privacy policy before going live.',
  },
  '/rental-info': {
    title: 'Rental Information',
    body: 'Rental price, deposit, availability and property features are provided by landlords and displayed as submitted. JT encourages landlords to keep this information accurate and up to date, and encourages students to verify details directly before making any payment.',
  },
  '/disclaimer': {
    title: 'Disclaimer',
    body: 'JT Property Rentals does not guarantee that any property, landlord or applicant is suitable, verified or risk-free. Users are responsible for conducting their own due diligence before entering into any rental agreement. Never pay a deposit before verifying a property, landlord and rental arrangement.',
  },
  '/popia': {
    title: 'POPIA Privacy Notice',
    body: 'Your personal information is processed by JT Property Rentals in accordance with the Protection of Personal Information Act (POPIA) of South Africa. Replace this placeholder with your finalised POPIA notice before going live.',
  },
}

export default function LegalPage() {
  const { pathname } = useLocation()
  const page = CONTENT[pathname] ?? { title: 'Legal', body: 'Content coming soon.' }

  return (
    <div className="max-w-2xl mx-auto px-5 py-16">
      <h1 className="font-display font-bold text-3xl mb-5">{page.title}</h1>
      <p className="text-slate-500 leading-relaxed">{page.body}</p>
    </div>
  )
}
