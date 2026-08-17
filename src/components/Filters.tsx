import { PROPERTY_TYPES, SUBURBS } from '../lib/types'
import type { PropertyFilters } from '../hooks/useInfiniteProperties'

interface Props {
  filters: PropertyFilters
  onChange: (filters: PropertyFilters) => void
}

export default function Filters({ filters, onChange }: Props) {
  function update(patch: Partial<PropertyFilters>) {
    onChange({ ...filters, ...patch })
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
      <div>
        <h4 className="text-xs font-mono-brand uppercase tracking-wide text-brand-600 mb-2.5">Location</h4>
        <select
          value={filters.suburb ?? ''}
          onChange={(e) => update({ suburb: e.target.value || undefined })}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All suburbs</option>
          {SUBURBS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="text-xs font-mono-brand uppercase tracking-wide text-brand-600 mb-2.5">Property type</h4>
        <select
          value={filters.propertyType ?? ''}
          onChange={(e) => update({ propertyType: e.target.value || undefined })}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Any type</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="text-xs font-mono-brand uppercase tracking-wide text-brand-600 mb-2.5">Maximum rent</h4>
        <input
          type="number"
          value={filters.maxRent ?? ''}
          onChange={(e) => update({ maxRent: e.target.value ? Number(e.target.value) : undefined })}
          placeholder="R"
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div>
        <h4 className="text-xs font-mono-brand uppercase tracking-wide text-brand-600 mb-2.5">Bedrooms</h4>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => update({ minBedrooms: filters.minBedrooms === n ? undefined : n })}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg border ${
                filters.minBedrooms === n ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 text-slate-600'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-mono-brand uppercase tracking-wide text-brand-600 mb-2.5">Features</h4>
        <div className="space-y-2">
          <Checkbox label="Wi-Fi" checked={!!filters.wifi} onChange={(v) => update({ wifi: v || undefined })} />
          <Checkbox label="Parking" checked={!!filters.parking} onChange={(v) => update({ parking: v || undefined })} />
          <Checkbox label="Furnished" checked={!!filters.furnished} onChange={(v) => update({ furnished: v || undefined })} />
          <Checkbox
            label="Student Friendly"
            checked={!!filters.studentFriendly}
            onChange={(v) => update({ studentFriendly: v || undefined })}
          />
        </div>
      </div>

      <button onClick={() => onChange({})} className="text-xs font-semibold text-brand-600 hover:underline">
        Clear all filters
      </button>
    </div>
  )
}

function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="accent-brand-600" />
      {label}
    </label>
  )
}
