import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import type { Enquiry } from '../../lib/types'

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('enquiries')
      .select('*, properties(title)')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setEnquiries((data ?? []) as Enquiry[])
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <h1 className="font-display font-bold text-2xl mb-6">Enquiries</h1>
      {loading ? (
        <p className="text-slate-400 text-sm">Loading…</p>
      ) : enquiries.length === 0 ? (
        <p className="text-slate-400 text-sm">No enquiries yet.</p>
      ) : (
        <div className="space-y-3">
          {enquiries.map((e) => (
            <div key={e.id} className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="flex flex-wrap justify-between gap-2 mb-2">
                <span className="font-semibold">{e.full_name}</span>
                <span className="text-xs text-slate-400">{new Date(e.created_at).toLocaleString()}</span>
              </div>
              <div className="text-sm text-slate-500 mb-2">
                {e.properties?.title ?? 'General enquiry'} · {e.phone} · {e.email}
              </div>
              {e.message && <p className="text-sm text-navy">{e.message}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
