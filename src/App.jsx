import React from 'react'
import Hero from './components/Hero'
import Services from './components/Services'
import Results from './components/Results'
import CTA from './components/CTA'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import TrustLogos from './components/TrustLogos'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100 antialiased">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.24),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.18),_transparent_22%)]" />

      <header className="sticky top-6 z-50 mx-auto flex max-w-6xl items-center justify-between px-6 py-4 backdrop-blur-md bg-white/3 rounded-2xl shadow-sm">
        <div className="text-2xl font-semibold tracking-tight">Public Image</div>
        <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
          <a href="#services" className="transition hover:text-white">Usluge</a>
          <a href="#results" className="transition hover:text-white">Rezultati</a>
          <a href="#contact" className="transition hover:text-white">Kontakt</a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-32">
        <Hero />
        <Services />
        <Results />
        <TrustLogos />
        <CTA />
        <section id="contact" className="mt-24">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Kontakt</h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">Kontaktirajte nas za besplatnu procenu vašeg digitalnog nastupa i precizni plan rasta.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
