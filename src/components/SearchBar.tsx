import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PROPERTY_TYPES } from '../lib/types'

export default function SearchBar({ dark = false }: { dark?: boolean }) {
  const navigate = useNavigate()
  const [suburb, setSuburb] = useState('')
  const [maxRent, setMaxRent] = useState('')
  const [type, setType] = useState('')

  function handleSearch() {
    const params = new URLSearchParams()
    if (suburb) params.set('suburb', suburb)
    if (maxRent) params.set('maxRent', maxRent)
    if (type) params.set('type', type)
    navigate(`/find?${params.toString()}`)
  }

  return (
    <div className={`rounded-2xl p-5 shadow-2xl shadow-navy/30 max-w-3xl ${dark ? 'bg-navy' : 'bg-white'}`}>
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_auto] gap-3.5 items-end">
        <Field label="Where do you want to stay?" dark={dark}>
          <input
            value={suburb}
            onChange={(e) => setSuburb(e.target.value)}
            placeholder="Scottsville, Hayfields…"
            className={inputClass(dark)}
          />
        </Field>
        <Field label="Maximum monthly rent" dark={dark}>
          <input
            value={maxRent}
            onChange={(e) => setMaxRent(e.target.value)}
            placeholder="R 5,500"
            inputMode="numeric"
            className={inputClass(dark)}
          />
        </Field>
        <Field label="Property type" dark={dark}>
          <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass(dark)}>
            <option value="">Any type</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <button
          onClick={handleSearch}
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-6 py-3.5 rounded-full transition"
        >
          Search
        </button>
      </div>
    </div>
  )
}

function Field({ label, dark, children }: { label: string; dark: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className={`block font-mono-brand text-[10px] uppercase tracking-wide mb-2 ${dark ? 'text-white/50' : 'text-slate-500'}`}>
        {label}
      </label>
      {children}
    </div>
  )
}

function inputClass(dark: boolean) {
  return `w-full bg-transparent border-b-2 ${
    dark ? 'border-white/20 text-white placeholder-white/40' : 'border-slate-200 text-navy'
  } py-2 text-sm outline-none focus:border-brand-500`
}
