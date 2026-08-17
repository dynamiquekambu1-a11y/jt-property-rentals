import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase, MEDIA_BUCKET } from '../../lib/supabase'
import { PROPERTY_TYPES } from '../../lib/types'
import type { Property, PropertyMedia } from '../../lib/types'

const emptyForm = {
  title: '',
  description: '',
  suburb: '',
  address: '',
  property_type: 'Apartment',
  monthly_rent: '',
  deposit: '',
  bedrooms: '1',
  bathrooms: '1',
  available_date: '',
  lease_period: '',
  student_friendly: true,
  furnished: false,
  wifi_available: false,
  parking_available: false,
  water_included: false,
  electricity_included: false,
  security_features: '',
  status: 'draft' as Property['status'],
}

export default function AdminPropertyForm() {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [media, setMedia] = useState<PropertyMedia[]>([])
  const [newFiles, setNewFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isEdit) return
    async function load() {
      const { data } = await supabase.from('properties').select('*, property_media(*)').eq('id', id).single()
      if (data) {
        setForm({
          title: data.title,
          description: data.description ?? '',
          suburb: data.suburb,
          address: data.address ?? '',
          property_type: data.property_type,
          monthly_rent: String(data.monthly_rent),
          deposit: data.deposit ? String(data.deposit) : '',
          bedrooms: String(data.bedrooms ?? ''),
          bathrooms: String(data.bathrooms ?? ''),
          available_date: data.available_date ?? '',
          lease_period: data.lease_period ?? '',
          student_friendly: data.student_friendly,
          furnished: data.furnished,
          wifi_available: data.wifi_available,
          parking_available: data.parking_available,
          water_included: data.water_included,
          electricity_included: data.electricity_included,
          security_features: data.security_features ?? '',
          status: data.status,
        })
        setMedia((data.property_media ?? []).sort((a: PropertyMedia, b: PropertyMedia) => a.sort_order - b.sort_order))
      }
      setLoading(false)
    }
    load()
  }, [id, isEdit])

  function set<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function moveMedia(index: number, direction: -1 | 1) {
    const arr = [...media]
    const target = index + direction
    if (target < 0 || target >= arr.length) return
    ;[arr[index], arr[target]] = [arr[target], arr[index]]
    setMedia(arr)
    await Promise.all(arr.map((m, i) => supabase.from('property_media').update({ sort_order: i }).eq('id', m.id)))
  }

  async function removeMedia(m: PropertyMedia) {
    await supabase.from('property_media').delete().eq('id', m.id)
    setMedia((prev) => prev.filter((x) => x.id !== m.id))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const payload = {
      title: form.title,
      description: form.description || null,
      suburb: form.suburb,
      address: form.address || null,
      property_type: form.property_type,
      monthly_rent: Number(form.monthly_rent || 0),
      deposit: form.deposit ? Number(form.deposit) : null,
      bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
      bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
      available_date: form.available_date || null,
      lease_period: form.lease_period || null,
      student_friendly: form.student_friendly,
      furnished: form.furnished,
      wifi_available: form.wifi_available,
      parking_available: form.parking_available,
      water_included: form.water_included,
      electricity_included: form.electricity_included,
      security_features: form.security_features || null,
      status: form.status,
    }

    try {
      let propertyId = id
      if (isEdit) {
        const { error } = await supabase.from('properties').update(payload).eq('id', id)
        if (error) throw error
      } else {
        const { data, error } = await supabase.from('properties').insert(payload).select().single()
        if (error) throw error
        propertyId = data.id
      }

      // upload any newly added files
      for (let i = 0; i < newFiles.length; i++) {
        const file = newFiles[i]
        const path = `admin/${propertyId}/${Date.now()}-${file.name}`
        const { error: upErr } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file)
        if (upErr) throw upErr
        const { data: publicUrl } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
        await supabase.from('property_media').insert({
          property_id: propertyId,
          media_type: file.type.startsWith('video') ? 'video' : 'image',
          media_url: publicUrl.publicUrl,
          sort_order: media.length + i,
        })
      }

      navigate('/admin/properties')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-slate-400 text-sm">Loading…</p>

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-bold text-2xl mb-6">{isEdit ? 'Edit Property' : 'Add Property'}</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-7 space-y-7">
        <Section title="Details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Title" full>
              <input required value={form.title} onChange={(e) => set('title', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Description" full>
              <textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Suburb">
              <input required value={form.suburb} onChange={(e) => set('suburb', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Address">
              <input value={form.address} onChange={(e) => set('address', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Property Type">
              <select value={form.property_type} onChange={(e) => set('property_type', e.target.value)} className={inputCls}>
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => set('status', e.target.value as Property['status'])} className={inputCls}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="hidden">Hidden</option>
                <option value="pending_review">Pending Review</option>
              </select>
            </Field>
            <Field label="Monthly Rent (R)">
              <input required value={form.monthly_rent} onChange={(e) => set('monthly_rent', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Deposit (R)">
              <input value={form.deposit} onChange={(e) => set('deposit', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Bedrooms">
              <input type="number" min={0} value={form.bedrooms} onChange={(e) => set('bedrooms', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Bathrooms">
              <input type="number" min={0} value={form.bathrooms} onChange={(e) => set('bathrooms', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Available Date">
              <input type="date" value={form.available_date} onChange={(e) => set('available_date', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Lease Period">
              <input placeholder="12 months" value={form.lease_period} onChange={(e) => set('lease_period', e.target.value)} className={inputCls} />
            </Field>
          </div>
        </Section>

        <Section title="Features">
          <div className="flex flex-wrap gap-2.5">
            {(
              [
                ['student_friendly', 'Student friendly'],
                ['furnished', 'Furnished'],
                ['wifi_available', 'Wi-Fi'],
                ['parking_available', 'Parking'],
                ['water_included', 'Water included'],
                ['electricity_included', 'Electricity included'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="text-sm border border-slate-200 rounded-full px-3.5 py-2 cursor-pointer flex items-center gap-2">
                <input type="checkbox" checked={form[key]} onChange={(e) => set(key, e.target.checked)} className="accent-brand-600" />
                {label}
              </label>
            ))}
          </div>
          <input
            placeholder="Security features (e.g. Electric fence, CCTV)"
            value={form.security_features}
            onChange={(e) => set('security_features', e.target.value)}
            className={`${inputCls} mt-3`}
          />
        </Section>

        {isEdit && media.length > 0 && (
          <Section title="Existing Media (first item shows first)">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {media.map((m, i) => (
                <div key={m.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="h-20 bg-slate-100">
                    {m.media_type === 'video' ? (
                      <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">▶ video</div>
                    ) : (
                      <img src={m.media_url} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex justify-between items-center px-2 py-1.5 text-xs">
                    <div className="flex gap-1">
                      <button type="button" onClick={() => moveMedia(i, -1)} className="text-slate-400 hover:text-navy">←</button>
                      <button type="button" onClick={() => moveMedia(i, 1)} className="text-slate-400 hover:text-navy">→</button>
                    </div>
                    <button type="button" onClick={() => removeMedia(m)} className="text-red-500 font-semibold">✕</button>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section title="Add Photos / Videos">
          <div className="border-2 border-dashed border-brand-400 bg-brand-50 rounded-2xl p-6 text-center">
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={(e) => setNewFiles(Array.from(e.target.files ?? []))}
              className="text-sm"
            />
            {newFiles.length > 0 && <p className="text-xs text-brand-700 font-semibold mt-2">{newFiles.length} new file(s) to upload</p>}
          </div>
        </Section>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-3">
          <button
            disabled={saving}
            className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-7 py-3 rounded-full disabled:opacity-50"
          >
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Property'}
          </button>
          <button type="button" onClick={() => navigate('/admin/properties')} className="text-sm font-semibold text-slate-500">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

const inputCls = 'w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-brand-500'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-600 mb-4 pb-3 border-b border-slate-200">{title}</div>
      {children}
    </div>
  )
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div className={full ? 'md:col-span-2' : ''}>
      <label className="block text-xs font-bold text-navy mb-1.5">{label}</label>
      {children}
    </div>
  )
}
