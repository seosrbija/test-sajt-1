import React from 'react'

export default function TrustLogos() {
  const logos = ['Vercel', 'Linear', 'Stripe', 'Figma', 'Notion']
  return (
    <section className="mt-12">
      <div className="mx-auto max-w-6xl rounded-2xl p-6 section-surface">
        <div className="mb-4 text-sm text-slate-300">Klijenti i partneri</div>
        <div className="trust-logos">
          {logos.map((l) => (
            <div key={l} className="trust-logo">{l}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
