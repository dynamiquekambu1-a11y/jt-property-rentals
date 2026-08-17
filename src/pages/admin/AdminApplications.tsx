import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import type { Application, ApplicationStatus } from '../../lib/types'

const STATUSES: ApplicationStatus[] = ['new', 'reviewing', 'contacted', 'approved', 'rejected']

export default function AdminApplications() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const { data } = await supabase
      .from('applications')
      .select('*, properties(title)')
      .order('created_at', { ascending: false })
    setApplications((data ?? []) as Application[])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function updateStatus(id: string, status: ApplicationStatus) {
    await supabase.from('applications').update({ status }).eq('id', id)
    load()
  }

  return (
    <div>
      <h1 className="font-display font-bold text-2xl mb-6">Applications</h1>
      {loading ? (
        <p className="text-slate-400 text-sm">Loading…</p>
      ) : applications.length === 0 ? (
        <p className="text-slate-400 text-sm">No applications yet.</p>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="p-4">Applicant</th>
                <th className="p-4">Property</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Institution</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a.id} className="border-t border-slate-100">
                  <td className="p-4 font-semibold">{a.full_name}</td>
                  <td className="p-4 text-slate-500">{a.properties?.title ?? '—'}</td>
                  <td className="p-4 text-slate-500">
                    <div>{a.phone}</div>
                    <div>{a.email}</div>
                  </td>
                  <td className="p-4 text-slate-500">{a.institution ?? '—'}</td>
                  <td className="p-4 text-slate-400">{new Date(a.created_at).toLocaleDateString()}</td>
                  <td className="p-4">
                    <select
                      value={a.status}
                      onChange={(e) => updateStatus(a.id, e.target.value as ApplicationStatus)}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
