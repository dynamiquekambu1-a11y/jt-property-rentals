import { useState } from 'react'
import { supabase, MEDIA_BUCKET } from '../lib/supabase'
import { PROPERTY_TYPES } from '../lib/types'

export default function ListProperty() {
  const [files, setFiles] = useState<File[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const form = new FormData(e.currentTarget)

    try {
      // 1. Create the property in pending_review status
      const { data: property, error: propError } = await supabase
        .from('properties')
        .insert({
          title: `${form.get('property_type')} — ${form.get('suburb')}`,
          suburb: form.get('suburb'),
          address: form.get('address'),
          property_type: form.get('property_type'),
          monthly_rent: Number(form.get('monthly_rent') || 0),
          deposit: form.get('deposit') ? Number(form.get('deposit')) : null,
          bedrooms: form.get('bedrooms') ? Number(form.get('bedrooms')) : null,
          bathrooms: form.get('bathrooms') ? Number(form.get('bathrooms')) : null,
          available_date: form.get('available_date') || null,
          student_friendly: form.get('student_friendly') === 'on',
          furnished: form.get('furnished') === 'on',
          wifi_available: form.get('wifi_available') === 'on',
          parking_available: form.get('parking_available') === 'on',
          water_included: form.get('water_included') === 'on',
          electricity_included: form.get('electricity_included') === 'on',
          security_features: form.get('security_features') === 'on' ? 'Yes' : null,
          status: 'pending_review',
        })
        .select()
        .single()

      if (propError) throw propError

      // 2. Upload media files to storage and attach to the property
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const path = `landlord-submissions/${property.id}/${Date.now()}-${file.name}`
        const { error: uploadError } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file)
        if (uploadError) throw uploadError

        const { data: publicUrl } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
        await supabase.from('property_media').insert({
          property_id: property.id,
          media_type: file.type.startsWith('video') ? 'video' : 'image',
          media_url: publicUrl.publicUrl,
          sort_order: i,
        })
      }

      // 3. Store owner contact details
      await supabase.from('landlord_submissions').insert({
        property_id: property.id,
        owner_full_name: form.get('owner_full_name'),
        owner_phone: form.get('owner_phone'),
        owner_email: form.get('owner_email'),
      })

      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-24 text-center">
        <div className="text-3xl mb-4">✅</div>
        <h1 className="font-display font-bold text-2xl mb-3">Thank you.</h1>
        <p className="text-slate-500">
          Your property has been submitted to JT Property Rentals for review. Our team will contact you regarding
          the listing and next steps.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-14">
      <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">Landlord Registration</div>
      <h1 className="font-display font-bold text-3xl mb-9">List your property with JT.</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-8 space-y-8">
        <FormSection title="Property Owner Details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Full Name"><input name="owner_full_name" required className={inputCls} /></Field>
            <Field label="Phone Number"><input name="owner_phone" required className={inputCls} /></Field>
            <Field label="Email Address" full><input name="owner_email" type="email" required className={inputCls} /></Field>
          </div>
        </FormSection>

        <FormSection title="Property Details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Property Address" full><input name="address" required className={inputCls} /></Field>
            <Field label="Suburb"><input name="suburb" required className={inputCls} /></Field>
            <Field label="Property Type">
              <select name="property_type" className={inputCls}>
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Number of Bedrooms"><input name="bedrooms" type="number" min={0} className={inputCls} /></Field>
            <Field label="Number of Bathrooms"><input name="bathrooms" type="number" min={0} className={inputCls} /></Field>
            <Field label="Monthly Rent"><input name="monthly_rent" required placeholder="R" className={inputCls} /></Field>
            <Field label="Deposit"><input name="deposit" placeholder="R" className={inputCls} /></Field>
            <Field label="Available Date"><input name="available_date" type="date" className={inputCls} /></Field>
          </div>
        </FormSection>

        <FormSection title="Student Accommodation">
          <div className="flex flex-wrap gap-2.5">
            {[
              ['student_friendly', 'Student friendly'],
              ['furnished', 'Furnished'],
              ['wifi_available', 'Wi-Fi available'],
              ['parking_available', 'Parking available'],
              ['water_included', 'Water included'],
              ['electricity_included', 'Electricity included'],
              ['security_features', 'Security features'],
            ].map(([name, label]) => (
              <label key={name} className="text-sm border border-slate-200 rounded-full px-3.5 py-2 cursor-pointer flex items-center gap-2">
                <input type="checkbox" name={name} className="accent-brand-600" />
                {label}
              </label>
            ))}
          </div>
        </FormSection>

        <FormSection title="Upload">
          <div className="border-2 border-dashed border-brand-400 bg-brand-50 rounded-2xl p-6 text-center">
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              className="text-sm"
            />
            <p className="text-xs text-slate-500 mt-2">Photographs and videos of the property. You can select multiple files.</p>
            {files.length > 0 && <p className="text-xs text-brand-700 font-semibold mt-2">{files.length} file(s) selected</p>}
          </div>
        </FormSection>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          disabled={submitting}
          className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm py-3.5 rounded-full disabled:opacity-50 transition"
        >
          {submitting ? 'Submitting…' : 'Submit Property'}
        </button>
      </form>
    </div>
  )
}

const inputCls = 'w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-brand-500'

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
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
