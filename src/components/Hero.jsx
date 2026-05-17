import React from 'react'

export default function Hero() {
  return (
    <section className="pt-20 lg:pt-28">
      <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-1.5 text-xs text-slate-200">Premium digitalni rast za ozbiljne brendove</div>

          <div className="max-w-2xl space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">Izgradite autoritet, osvojite organske pretrage i povećajte konverzije</h1>
            <p className="text-base leading-7 text-slate-300">Kombinujemo SEO, Google Ads, UX optimizaciju i AI podršku da donesemo merljive rezultate za regionalne i domaće brendove.</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contact" className="btn-primary hover-raise">Zatražite konsultaciju</a>
            <a href="#services" className="btn-secondary hover-raise">Pogledajte usluge</a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="premium-card text-center hover-raise">
              <div className="text-3xl font-semibold text-white">120%</div>
              <div className="mt-2 text-sm text-slate-300">Rast organskog saobraćaja</div>
            </div>
            <div className="premium-card text-center hover-raise">
              <div className="text-3xl font-semibold text-white">70%</div>
              <div className="mt-2 text-sm text-slate-300">Bolje konverzije</div>
            </div>
            <div className="premium-card text-center hover-raise">
              <div className="text-3xl font-semibold text-white">30%</div>
              <div className="mt-2 text-sm text-slate-300">Niži CPA</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="hero-panel relative overflow-hidden rounded-[2rem] p-8 shadow-2xl group">
            <div className="absolute -left-12 -top-6 h-44 w-44 rounded-full bg-indigo-500/20 float-glow floaty" />
            <div className="absolute -right-6 top-12 h-56 w-56 rounded-full bg-cyan-400/18 float-glow--soft" />

            <div className="relative space-y-6">
              <div className="inline-flex rounded-full bg-white/5 px-4 py-2 text-sm text-slate-100">Najbrži put do bolje vidljivosti</div>

              <div className="grid gap-5 rounded-[1.5rem] bg-slate-950/60 p-6 text-slate-100 section-surface">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.24em] text-slate-400">SEO performanse</div>
                    <div className="mt-3 text-3xl font-bold">+85</div>
                  </div>
                  <div className="rounded-3xl bg-gradient-to-r from-indigo-600/20 to-indigo-400/10 px-4 py-2 text-sm text-indigo-100">Accelerated</div>
                </div>

                <div className="grid gap-3 text-sm text-slate-300">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-100">Organski klikovi</span>
                    <span className="font-semibold text-white">+42%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-100">Povraćaj ulaganja</span>
                    <span className="font-semibold text-white">+210%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-100">Prosečan CTR</span>
                    <span className="font-semibold text-white">5.8%</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="pointer-events-none absolute -bottom-10 left-1/2 h-24 w-96 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
