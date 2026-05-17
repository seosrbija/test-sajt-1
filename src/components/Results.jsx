import React from 'react'

const items = [
  { k: 'Povećanje organskog saobraćaja', v: '120%+' },
  { k: 'Povećanje konverzija', v: '70%+' },
  { k: 'Smanjenje CPA', v: '30%+' }
]

export default function Results() {
  return (
    <section id="results" className="mt-20">
      <h2 className="text-3xl font-bold mb-6">Rezultati i reference</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map(i => (
          <div key={i.k} className="card text-center">
            <div className="text-4xl font-extrabold">{i.v}</div>
            <div className="mt-2 text-sm text-gray-300">{i.k}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 card">
        <h3 className="text-xl font-semibold">Reference</h3>
        <p className="mt-3 text-gray-300">Radili smo sa lokalnim i regionalnim brendovima na kampanjama koje su dale merljive rezultate. (Lista klijenata — placeholder)</p>
      </div>
    </section>
  )
}
