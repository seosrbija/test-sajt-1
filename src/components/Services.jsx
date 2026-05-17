import React from 'react'

const services = [
  { title: 'SEO', desc: 'Tehnički SEO, sadržajna strategija i off-page optimizacija za dugoročan rast.' },
  { title: 'Google Ads', desc: 'Ciljane kampanje sa jasnim ROI fokusom i optimizacijom konverzija.' },
  { title: 'Izrada sajtova', desc: 'Brzi, pristupačni i SEO-friendly sajtovi sa modernim UX-om.' },
  { title: 'AI optimizacija', desc: 'Korišćenje AI alata za optimizaciju sadržaja, oglasa i procesa.' }
]

export default function Services() {
  return (
    <section id="services" className="mt-20">
      <h2 className="text-3xl font-bold mb-8">Naše usluge</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map(s => (
          <article key={s.title} className="card">
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-gray-300">{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
