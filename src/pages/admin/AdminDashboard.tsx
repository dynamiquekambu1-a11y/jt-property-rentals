import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ published: 0, draft: 0, pending: 0, applications: 0, enquiries: 0 })

  useEffect(() => {
    async function load() {
      const [published, draft, pending, applications, enquiries] = await Promise.all([
        supabase.from('properties').select('id', { count: 'exact', head: true }).eq('status', 'published'),
        supabase.from('properties').select('id', { count: 'exact', head: true }).eq('status', 'draft'),
        supabase.from('properties').select('id', { count: 'exact', head: true }).eq('status', 'pending_review'),
        supabase.from('applications').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('enquiries').select('id', { count: 'exact', head: true }),
      ])
      setCounts({
        published: published.count ?? 0,
        draft: draft.count ?? 0,
        pending: pending.count ?? 0,
        applications: applications.count ?? 0,
        enquiries: enquiries.count ?? 0,
      })
    }
    load()
  }, [])

  const cards = [
    ['Published Properties', counts.published, '/admin/properties'],
    ['Draft / Pending Review', counts.draft + counts.pending, '/admin/properties'],
    ['New Applications', counts.applications, '/admin/applications'],
    ['Total Enquiries', counts.enquiries, '/admin/enquiries'],
  ] as const

  return (
    <div>
      <h1 className="font-display font-bold text-2xl mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map(([label, value, to]) => (
          <Link key={label} to={to} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition">
            <div className="font-mono-brand text-3xl font-bold text-brand-600">{value}</div>
            <div className="text-sm text-slate-500 mt-1.5">{label}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
