"use client"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gray-100 text-center py-6 text-sm text-gray-600 mt-10">
      
      <p className="mb-2">
        UX/UI Opdracht – Reactiviteit ({currentYear})
      </p>

      <p className="mb-4">
        Analyse en ontwerp gebaseerd op artikels van De Standaard
      </p>

      <div className="flex justify-center gap-6 text-blue-600">
        <Link href="/">Home</Link>
        <Link href="/artikel1">Artikel 1</Link>
        <Link href="/artikel2">Artikel 2</Link>
        <Link href="/artikel3">Artikel 3</Link>
      </div>

    </footer>
  )
}