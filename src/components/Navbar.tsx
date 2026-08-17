import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/find', label: 'Find Accommodation' },
  { to: '/list-property', label: 'List Your Property' },
  { to: '/for-students', label: 'For Students' },
  { to: '/for-landlords', label: 'For Landlords' },
  { to: '/about', label: 'About JT' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between py-3.5">
        <Link to="/" className="font-display font-extrabold text-white text-lg">
          JT <span className="text-brand-400">Property Rentals</span>
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-semibold text-white/75">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? 'text-white' : 'hover:text-white transition')}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex gap-2 items-center">
          <Link
            to="/admin"
            className="text-xs text-white font-bold px-4 py-2 rounded-full border border-white/30 hover:border-white/60 transition"
          >
            Admin Login
          </Link>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className="w-5 h-0.5 bg-white rounded" />
          <span className="w-5 h-0.5 bg-white rounded" />
          <span className="w-5 h-0.5 bg-white rounded" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-navy px-5 pb-5 flex flex-col gap-3">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-white/85 text-sm font-semibold py-1">
              {l.label}
            </NavLink>
          ))}
          <Link to="/admin" onClick={() => setOpen(false)} className="text-brand-400 text-sm font-semibold py-1">
            Admin Login
          </Link>
        </div>
      )}
    </header>
  )
}
