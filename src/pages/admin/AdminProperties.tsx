import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import type { Property } from '../../lib/types'

export default function AdminProperties() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('properties')
      .select('*, property_media(*)')
      .order('created_at', { ascending: false })
    setProperties((data ?? []) as Property[])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function toggleStatus(p: Property) {
    const next = p.status === 'published' ? 'hidden' : 'published'
    await supabase.from('properties').update({ status: next }).eq('id', p.id)
    load()
  }

  async function publish(p: Property) {
    await supabase.from('properties').update({ status: 'published' }).eq('id', p.id)
    load()
  }

  async function remove(p: Property) {
    if (!confirm(`Permanently delete "${p.title}"? This cannot be undone.`)) return
    await supabase.from('properties').delete().eq('id', p.id)
    load()
  }

  const filtered = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) || p.suburb.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display font-bold text-2xl">Properties</h1>
        <Link to="/admin/properties/new" className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-5 py-2.5 rounded-full transition">
          + Add Property
        </Link>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by title or suburb…"
        className="w-full max-w-sm border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm mb-5"
      />

      {loading ? (
        <p className="text-slate-400 text-sm">Loading…</p>
      ) : filtered.length === 0 ? (
        <p className="text-slate-400 text-sm">No properties found.</p>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="p-4">Property</th>
                <th className="p-4">Location</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const thumb = p.property_media?.[0]?.media_url
                return (
                  <tr key={p.id} className="border-t border-slate-100">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                        {thumb && <img src={thumb} className="w-full h-full object-cover" />}
                      </div>
                      <span className="font-semibold">{p.title}</span>
                      {p.is_demo && <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">DEMO</span>}
                    </td>
                    <td className="p-4 text-slate-500">{p.suburb}</td>
                    <td className="p-4 font-mono-brand">R{Number(p.monthly_rent).toLocaleString()}</td>
                    <td className="p-4">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="p-4 text-slate-400">{new Date(p.created_at).toLocaleDateString()}</td>
                    <td className="p-4">
                      <div className="flex gap-2 justify-end">
                        <Link to={`/admin/properties/${p.id}`} className="text-brand-600 font-semibold hover:underline">
                          Edit
                        </Link>
                        {p.status === 'pending_review' ? (
                          <button onClick={() => publish(p)} className="text-emerald-600 font-semibold hover:underline">
                            Publish
                          </button>
                        ) : (
                          <button onClick={() => toggleStatus(p)} className="text-slate-500 font-semibold hover:underline">
                            {p.status === 'published' ? 'Hide' : 'Publish'}
                          </button>
                        )}
                        <button onClick={() => remove(p)} className="text-red-500 font-semibold hover:underline">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    published: 'bg-emerald-100 text-emerald-700',
    draft: 'bg-slate-100 text-slate-600',
    hidden: 'bg-slate-200 text-slate-500',
    pending_review: 'bg-amber-100 text-amber-700',
  }
  return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[status]}`}>{status.replace('_', ' ')}</span>
}
