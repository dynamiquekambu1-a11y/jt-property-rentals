import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const links = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/properties', label: 'Properties' },
  { to: '/admin/properties/new', label: 'Add Property' },
  { to: '/admin/applications', label: 'Applications' },
  { to: '/admin/enquiries', label: 'Enquiries' },
]

export default function AdminLayout() {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <aside className="md:w-56 bg-navy text-white shrink-0">
        <div className="p-5 font-display font-bold">
          JT <span className="text-brand-400">Admin</span>
        </div>
        <nav className="flex md:flex-col overflow-x-auto md:overflow-visible px-3 md:px-3 gap-1 pb-3 md:pb-0">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `whitespace-nowrap text-sm px-3.5 py-2.5 rounded-lg ${
                  isActive ? 'bg-brand-600 text-white' : 'text-white/70 hover:bg-white/5'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <button onClick={handleLogout} className="whitespace-nowrap text-sm px-3.5 py-2.5 rounded-lg text-white/70 hover:bg-white/5 text-left mt-0 md:mt-4">
            Logout
          </button>
        </nav>
      </aside>
      <main className="flex-1 p-5 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}
