import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-navy text-white/75 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-11 border-b border-white/10">
          <div>
            <div className="font-display font-extrabold text-white text-xl mb-2">
              JT <span className="text-brand-400">Property Rentals</span>
            </div>
            <p className="text-brand-400 font-semibold mb-2">Find Your Place. Start Your Journey.</p>
            <p className="text-sm text-white/55 max-w-xs">Student accommodation in Pietermaritzburg.</p>
          </div>

          <FooterCol
            title="Quick Links"
            items={[
              { to: '/', label: 'Home' },
              { to: '/find', label: 'Find Accommodation' },
              { to: '/list-property', label: 'List Your Property' },
              { to: '/for-students', label: 'For Students' },
              { to: '/for-landlords', label: 'For Landlords' },
              { to: '/about', label: 'About JT' },
              { to: '/contact', label: 'Contact' },
            ]}
          />

          <FooterCol
            title="Legal"
            items={[
              { to: '/terms', label: 'Terms & Conditions' },
              { to: '/privacy', label: 'Privacy Policy' },
              { to: '/rental-info', label: 'Rental Information' },
              { to: '/disclaimer', label: 'Disclaimer' },
              { to: '/popia', label: 'POPIA Privacy Notice' },
            ]}
          />

          <div>
            <h4 className="text-white text-xs uppercase tracking-wide font-bold mb-3.5">
              JT Civil and Building Projects
            </h4>
            <p className="text-sm text-white/55">Building Projects · Renovations · Property Services</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-2 pt-6 text-xs text-white/45">
          <span>© {new Date().getFullYear()} JT Property Rentals. All Rights Reserved.</span>
          <span>A division of JT Civil and Building Projects</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-white text-xs uppercase tracking-wide font-bold mb-3.5">{title}</h4>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-sm text-white/62 hover:text-brand-400 transition">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
