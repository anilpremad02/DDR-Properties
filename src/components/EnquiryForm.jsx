import { useState } from 'react'

import { plotSizes, budgets } from '../data/site'
import { projectList } from '../data/projects'

const empty = { name: '', email: '', phone: '', location: '', project: '', plot_size: '', budget: '', message: '' }

const rules = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.'),
  phone: (v) => (/^[0-9+\-\s]{10,15}$/.test(v.trim()) ? '' : 'Enter a valid phone number.'),
  plot_size: (v) => (v ? '' : 'Please select a plot size.'),
  budget: (v) => (v ? '' : 'Please select a budget.'),
}

const input = (err) =>
  `w-full rounded-full border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-[#0d6efd] focus:ring-4 focus:ring-[#0d6efd]/15 ${err ? 'border-red-500' : 'border-slate-300'}`


function Field({ name, label, error, children, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label htmlFor={`f-${name}`} className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      {children}
      {error && <small className="mt-1 block text-xs text-red-600">{error}</small>}
    </div>
  )
}


export default function EnquiryForm({ defaultProject = '', showProject = false, onDone }) {
  const [form, setForm] = useState({ ...empty, project: String(defaultProject || '') })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null) 

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: '' }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = {}
    Object.keys(rules).forEach((k) => { const m = rules[k](form[k]); if (m) found[k] = m })
    setErrors(found)
    if (Object.keys(found).length) return setResult({ ok: false, message: 'Please fix the highlighted fields.' })

    setSending(true)
    setResult(null)
    const res = await submitEnquiry(form)
    setSending(false)

    if (res.ok) {
      setResult({ ok: true, message: res.message })
      setForm({ ...empty, project: String(defaultProject || '') })
    } else {
      setErrors(res.errors || {})
      setResult({ ok: false, message: res.message })
    }
  }

  
  if (result?.ok) {
    return (
      <div className="grid place-items-center gap-3 py-10 text-center">
        <i className="bi bi-check-circle-fill text-6xl text-green-500" />
        <h5 className="text-2xl font-bold">Success</h5>
        <p className="max-w-xs text-[#555]">{result.message}</p>
        <button type="button" onClick={onDone || (() => setResult(null))} className="mt-2 cursor-pointer rounded-full bg-[#0d6efd] px-8 py-2.5 font-medium text-white transition hover:bg-blue-700">OK</button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-x-3 gap-y-3 min-[480px]:grid-cols-2">
        <Field name="name" label="Name" error={errors.name}>
          <input id="f-name" name="name" value={form.name} onChange={update} placeholder="Enter Name" autoComplete="name" className={input(errors.name)} />
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          <input id="f-email" type="email" name="email" value={form.email} onChange={update} placeholder="Enter Email" autoComplete="email" className={input(errors.email)} />
        </Field>
        <Field name="phone" label="Number" error={errors.phone}>
          <input id="f-phone" type="tel" inputMode="numeric" name="phone" value={form.phone} onChange={update} placeholder="Enter Number" autoComplete="tel" className={input(errors.phone)} />
        </Field>
        <Field name="location" label="Location" error={errors.location}>
          <input id="f-location" name="location" value={form.location} onChange={update} placeholder="Enter Location" className={input(errors.location)} />
        </Field>

        {showProject && (
          <Field name="project" label="Project" error={errors.project} full>
            <select id="f-project" name="project" value={form.project} onChange={update} className={input(errors.project)}>
              <option value="">Select Project (optional)</option>
              {projectList.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
        )}

        <Field name="plot_size" label="Plot Size" error={errors.plot_size}>
          <select id="f-plot_size" name="plot_size" value={form.plot_size} onChange={update} className={input(errors.plot_size)}>
            <option value="">Select</option>
            {plotSizes.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
        <Field name="budget" label="Budget" error={errors.budget}>
          <select id="f-budget" name="budget" value={form.budget} onChange={update} className={input(errors.budget)}>
            <option value="">Select</option>
            {budgets.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
        <Field name="message" label="Message" error={errors.message} full>
          <textarea id="f-message" name="message" rows={3} value={form.message} onChange={update} className={`${input(errors.message)} !rounded-[10px] resize-y`} />
        </Field>
      </div>

      <p role="status" className={`mt-2 min-h-5 text-sm ${result && !result.ok ? 'text-red-600' : ''}`}>{result && !result.ok ? result.message : ''}</p>

      <button type="submit" disabled={sending} className="mt-1 w-full cursor-pointer rounded-md bg-[#0d6efd] py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-70">
        {sending ? 'Sending...' : 'Submit'}
      </button>
    </form>
  )
}
