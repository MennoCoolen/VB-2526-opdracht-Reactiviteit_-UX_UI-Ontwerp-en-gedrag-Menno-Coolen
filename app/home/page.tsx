import Link from "next/link";
import Header from "@/components/Header/Header";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">

      <Header />  {/* ✅ HIER TOEGEVOEGD */}

      {/* HERO */}
      <section className="text-center py-20 px-6 bg-white border-b">
        <h1 className="text-5xl font-bold mb-4 tracking-tight">
          UX/UI Analyse van AI-artikels
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
          In dit project analyseer ik drie artikels van De Standaard en pas ik UX/UI principes toe om de leesbaarheid, structuur en gebruikerservaring te verbeteren.
        </p>
      </section>

      {/* CONTENT */}
      <section className="max-w-5xl mx-auto p-8 space-y-12">

        {/* Subtitel */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">
            Bekijk de artikels
          </h2>
          <p className="text-gray-500">
            Klik op een artikel om de analyse en het herontwerp te bekijken
          </p>
        </div>

        {/* Artikels grid */}
        <div className="grid gap-8 md:grid-cols-3">

          {/* Artikel 1 */}
          <Link
            href="/artikel1"
            className="group block p-6 rounded-xl bg-blue-50 border border-blue-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer"
          >
            <div className="text-3xl mb-3">📄</div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-700">
              AI en sociale media
            </h3>
            <p className="text-gray-600 text-sm">
              Hoe AI content beïnvloedt en gebruikersgedrag stuurt
            </p>

            {/* UX detail */}
            <p className="text-sm text-blue-600 mt-3 opacity-0 group-hover:opacity-100 transition">
              Lees artikel →
            </p>
          </Link>

          {/* Artikel 2 */}
          <Link
            href="/artikel2"
            className="group block p-6 rounded-xl bg-green-50 border border-green-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer"
          >
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-green-700">
              Vibecoding met AI
            </h3>
            <p className="text-gray-600 text-sm">
              Apps bouwen met AI en de toekomst van programmeren
            </p>

            <p className="text-sm text-green-600 mt-3 opacity-0 group-hover:opacity-100 transition">
              Lees artikel →
            </p>
          </Link>

          {/* Artikel 3 */}
          <Link
            href="/artikel3"
            className="group block p-6 rounded-xl bg-red-50 border border-red-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer"
          >
            <div className="text-3xl mb-3">🧠</div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-red-700">
              Silicon Valley en AI
            </h3>
            <p className="text-gray-600 text-sm">
              Ethiek, macht en de rol van technologiebedrijven
            </p>

            <p className="text-sm text-red-600 mt-3 opacity-0 group-hover:opacity-100 transition">
              Lees artikel →
            </p>
          </Link>

        </div>

        {/* EXTRA UX SECTIE */}
        <div className="text-center border-t pt-10">
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Dit project toont hoe UX/UI-analyse kan worden toegepast om artikels duidelijker,
            visueel aantrekkelijker en gebruiksvriendelijker te maken.
          </p>
        </div>

      </section>

    </main>
  );
}