import React from 'react'

export default function CTA() {
  return (
    <section className="mt-20 grid items-center gap-6 rounded-2xl p-6 section-surface">
      <div className="flex items-center justify-between flex-col gap-4 sm:flex-row">
        <div>
          <h2 className="text-2xl font-semibold">Spremni za rast?</h2>
          <p className="mt-2 text-slate-300">Zakažite besplatnu konsultaciju i saznajte kako možemo unaprediti vaš online nastup.</p>
        </div>
        <div>
          <a href="#contact" className="btn-primary btn-cta">Zakažite konsultaciju</a>
        </div>
      </div>
    </section>
  )
}
