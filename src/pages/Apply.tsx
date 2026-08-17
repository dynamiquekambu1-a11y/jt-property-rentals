import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const STEPS = ['Your Details', 'Student Details', 'Accommodation', 'Supporting Info']

export default function Apply() {
  const [searchParams] = useSearchParams()
  const propertyId = searchParams.get('property')
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [data, setData] = useState<Record<string, string>>({})

  function update(key: string, value: string) {
    setData((d) => ({ ...d, [key]: value }))
  }

  async function handleSubmit() {
    setSubmitting(true)
    await supabase.from('applications').insert({
      property_id: propertyId || null,
      full_name: data.full_name,
      phone: data.phone,
      email: data.email,
      id_or_passport: data.id_or_passport || null,
      institution: data.institution || null,
      course: data.course || null,
      year_of_study: data.year_of_study || null,
      student_number: data.student_number || null,
      preferred_suburb: data.preferred_suburb || null,
      monthly_budget: data.monthly_budget ? Number(data.monthly_budget) : null,
      move_in_date: data.move_in_date || null,
      accommodation_preference: data.accommodation_preference || null,
      furnished_preference: data.furnished_preference || null,
    })
    setSubmitting(false)
    setDone(true)
  }

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-5 py-24 text-center">
        <div className="text-3xl mb-4">✅</div>
        <h1 className="font-display font-bold text-2xl mb-3">Thank you.</h1>
        <p className="text-slate-500">
          Your application has been submitted successfully. JT Property Rentals will contact you regarding the next
          steps.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-14">
      <div className="font-mono-brand text-xs uppercase tracking-widest text-brand-500 mb-3">Tenant Application</div>
      <h1 className="font-display font-bold text-3xl mb-7">Find your student home.</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={`font-mono-brand text-xs uppercase tracking-wide px-3.5 py-2 rounded-full border ${
              i === step ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 text-slate-400'
            }`}
          >
            {String(i + 1).padStart(2, '0')} · {s}
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-8">
        {step === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Full name"><input required className={inputCls} onChange={(e) => update('full_name', e.target.value)} /></Field>
            <Field label="Phone number"><input required className={inputCls} onChange={(e) => update('phone', e.target.value)} /></Field>
            <Field label="Email"><input required type="email" className={inputCls} onChange={(e) => update('email', e.target.value)} /></Field>
            <Field label="ID / passport number"><input className={inputCls} onChange={(e) => update('id_or_passport', e.target.value)} /></Field>
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Institution"><input className={inputCls} onChange={(e) => update('institution', e.target.value)} /></Field>
            <Field label="Course / programme"><input className={inputCls} onChange={(e) => update('course', e.target.value)} /></Field>
            <Field label="Year of study"><input className={inputCls} onChange={(e) => update('year_of_study', e.target.value)} /></Field>
            <Field label="Student number (if applicable)"><input className={inputCls} onChange={(e) => update('student_number', e.target.value)} /></Field>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Preferred suburb"><input className={inputCls} onChange={(e) => update('preferred_suburb', e.target.value)} /></Field>
            <Field label="Maximum monthly budget"><input placeholder="R" className={inputCls} onChange={(e) => update('monthly_budget', e.target.value)} /></Field>
            <Field label="Preferred move-in date"><input type="date" className={inputCls} onChange={(e) => update('move_in_date', e.target.value)} /></Field>
            <Field label="Single / shared accommodation">
              <select className={inputCls} onChange={(e) => update('accommodation_preference', e.target.value)}>
                <option value="">Select…</option>
                <option value="Single">Single</option>
                <option value="Shared">Shared</option>
                <option value="Either">Either</option>
              </select>
            </Field>
            <Field label="Furnished / unfurnished">
              <select className={inputCls} onChange={(e) => update('furnished_preference', e.target.value)}>
                <option value="">Select…</option>
                <option value="Furnished">Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
                <option value="Either">Either</option>
              </select>
            </Field>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="border-2 border-dashed border-brand-400 bg-brand-50 rounded-2xl p-6 text-center">
              <input type="file" multiple className="text-sm" />
              <p className="text-xs text-slate-500 mt-2">Upload the documents requested for this application.</p>
            </div>
            <p className="text-xs text-slate-400 mt-5">
              Your personal information will be handled in accordance with JT Property Rentals' privacy policy and
              applicable South African data-protection requirements.
            </p>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
            className="text-sm font-semibold text-slate-500 disabled:opacity-0"
          >
            ← Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="bg-navy text-white font-bold text-sm px-7 py-3 rounded-full"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm px-7 py-3 rounded-full disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'Submit Application'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

const inputCls = 'w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-brand-500'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-bold text-navy mb-1.5">{label}</label>
      {children}
    </div>
  )
}
