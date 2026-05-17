import React, { useState } from 'react'

export default function ContactForm() {
  const [state, setState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state)
      })
      if (res.ok) setStatus('success')
      else setStatus('error')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-white/8 bg-white/3 p-8 backdrop-blur-sm md:grid-cols-2">
      <input required value={state.name} onChange={e => setState(s => ({ ...s, name: e.target.value }))} placeholder="Ime i prezime" className="input-field" />
      <input required type="email" value={state.email} onChange={e => setState(s => ({ ...s, email: e.target.value }))} placeholder="Email" className="input-field" />
      <textarea required value={state.message} onChange={e => setState(s => ({ ...s, message: e.target.value }))} placeholder="Poruka" className="input-field md:col-span-2 h-36 resize-none" />
      <div className="md:col-span-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn-primary">Pošaljite poruku</button>
        <div className="text-sm text-slate-300">{status === 'loading' ? 'Šaljem...' : status === 'success' ? 'Hvala! Kontaktiraćemo vas uskoro.' : status === 'error' ? 'Došlo je do greške.' : ''}</div>
      </div>
    </form>
  )
}
