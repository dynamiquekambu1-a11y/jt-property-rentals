export default function About() {
  return (
    <div>
      <section className="max-w-3xl mx-auto px-5 py-16">
        <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">About JT Property Rentals</div>
        <h1 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-5">
          A construction business, expanding into trusted rental connections.
        </h1>
        <p className="text-slate-500 text-lg">
          JT Property Rentals is a rental-accommodation initiative from JT Civil and Building Projects, a South
          African business involved in building and renovation projects. Our vision is to expand beyond
          construction and help create a trusted connection between property owners and people looking for
          accommodation.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-16 grid grid-cols-1 md:grid-cols-2 gap-9">
        <div className="border-t-4 border-brand-500 pt-5">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-2">Our Vision</div>
          <p className="font-display font-semibold text-xl">
            To become one of Pietermaritzburg's trusted student accommodation platforms.
          </p>
        </div>
        <div className="border-t-4 border-brand-500 pt-5">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-2">Our Mission</div>
          <p className="font-display font-semibold text-xl">
            To make it easier for students to discover accommodation and easier for landlords to reach genuine
            prospective tenants.
          </p>
        </div>
      </section>

      <section className="bg-brand-50 py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">The JT Ecosystem</div>
          <h2 className="font-display font-bold text-3xl mb-10">Build. Renovate. Advertise. Connect.</h2>
          <div className="flex flex-col md:flex-row gap-0">
            {[
              ['JT Civil & Building', 'Build', true],
              ['JT Property Services', 'Renovate', false],
              ['JT Property Rentals', 'Advertise', true],
              ['Student', 'Search', false],
              ['JT', 'Connect', true],
              ['Landlord', 'Rent', false],
            ].map(([who, what, hi], i, arr) => (
              <div key={who as string} className="flex flex-col md:flex-row items-stretch flex-1">
                <div className={`flex-1 rounded-xl p-6 ${hi ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200'}`}>
                  <div className={`font-mono-brand text-xs uppercase tracking-wide mb-1.5 ${hi ? 'text-white/65' : 'text-slate-400'}`}>
                    {who}
                  </div>
                  <div className={`font-display font-bold text-lg ${hi ? 'text-white' : 'text-brand-600'}`}>{what}</div>
                </div>
                {i < arr.length - 1 && (
                  <div className="flex items-center justify-center text-brand-500 text-lg px-2 py-2 md:py-0">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
