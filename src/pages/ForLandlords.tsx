import { Link } from 'react-router-dom'

const helpItems = [
  'Advertise your property',
  'Reach student tenants',
  'Display your property\u2019s photographs',
  'Present rental information clearly',
  'Receive enquiries',
  'Connect with prospective tenants',
  'Assist with the tenant-placement process',
]

const steps = [
  ['01', 'List your property', 'Submit your property details, photographs, videos, rental price and availability.'],
  ['02', 'JT reviews the listing', 'We check the information submitted before publishing the property.'],
  ['03', 'Students discover your property', 'Your property becomes visible to students searching for accommodation.'],
  ['04', 'Receive interested applicants', 'Students can enquire or submit an application.'],
  ['05', 'Connect with your next tenant', 'JT facilitates the connection between landlord and prospective tenant.'],
]

export default function ForLandlords() {
  return (
    <div>
      <section className="bg-navy py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-400 mb-3">For Landlords</div>
          <h1 className="font-display font-bold text-white text-3xl md:text-5xl max-w-xl mb-5">
            Have student accommodation to rent?
          </h1>
          <p className="text-white/75 max-w-md mb-8">
            If you own accommodation in Pietermaritzburg and want to reach students looking for a place to stay,
            list your property with JT Property Rentals.
          </p>
          <Link to="/list-property" className="inline-block bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-7 py-3.5 rounded-full transition">
            List My Property
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-20">
        <h2 className="font-display font-bold text-3xl mb-8">We help you:</h2>
        <ul className="max-w-lg space-y-3 mb-3">
          {helpItems.map((i) => (
            <li key={i} className="flex gap-3 text-sm border-b border-slate-200 py-3">
              <span className="text-brand-500 font-bold">✓</span> {i}
            </li>
          ))}
        </ul>
        <p className="text-xs font-mono-brand text-slate-400 mt-4">
          Landlords pay JT according to the applicable advertising/placement agreement.
        </p>
      </section>

      <section className="bg-brand-50 py-20">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="font-display font-bold text-3xl mb-12">List. Connect. Rent.</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {steps.map(([num, title, text]) => (
              <div key={num} className="md:border-l md:border-slate-300 md:pl-5">
                <div className="font-mono-brand text-brand-500 font-bold text-sm mb-2">{num}</div>
                <h3 className="font-display font-bold mb-1.5">{title}</h3>
                <p className="text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/list-property" className="inline-block bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-7 py-3.5 rounded-full transition">
              List Your Property Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
