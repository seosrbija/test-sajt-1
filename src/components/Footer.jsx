import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/20 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm">© {new Date().getFullYear()} Public Image — Novi Sad</div>
        <div className="text-sm">Adresa • Telefon • email@example.com</div>
      </div>
    </footer>
  )
}
