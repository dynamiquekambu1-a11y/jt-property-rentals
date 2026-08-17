import { Link } from 'react-router-dom'

export default function ForStudents() {
  return (
    <div>
      <section className="bg-navy py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-400 mb-3">For Students</div>
          <h1 className="font-display font-bold text-white text-3xl md:text-5xl max-w-xl mb-5">Your next room could be here.</h1>
          <p className="text-white/75 max-w-md mb-8">
            Looking for student accommodation shouldn't be stressful. JT Property Rentals helps students discover
            rental accommodation in Pietermaritzburg and connect with landlords offering available properties.
          </p>
          <Link to="/find" className="inline-block bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-7 py-3.5 rounded-full transition">
            Find Accommodation
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-4">What you may need</div>
          <ul className="space-y-3">
            {[
              'South African ID / passport',
              'Proof of student registration / admission',
              'Proof of income or sponsor information, where applicable',
              'Contact details',
              'Preferred accommodation area',
              'Desired move-in date',
              'Accommodation budget',
            ].map((i) => (
              <li key={i} className="text-sm border-b border-dashed border-slate-200 pb-3 last:border-0 flex gap-2">
                <span className="text-brand-500">—</span> {i}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display font-bold text-3xl mb-4">Don't wait until the last minute.</h2>
          <p className="text-slate-500 mb-6">Create your student accommodation profile and start looking for available properties.</p>
          <Link to="/apply" className="inline-block bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-7 py-3.5 rounded-full transition">
            Start My Search
          </Link>
        </div>
      </section>
    </div>
  )
}
