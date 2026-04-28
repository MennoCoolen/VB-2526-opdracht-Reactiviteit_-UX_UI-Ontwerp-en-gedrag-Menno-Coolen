import Header from "@/components/Header/Header";

export default function Artikel2() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <Header />

      {/* CONTENT */}
      <section className="max-w-3xl mx-auto p-8 space-y-8">

        {/* Titel + Tags */}
        <div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">
            Vibecoding: apps bouwen met AI
          </h1>

          <p className="text-sm text-gray-400">
            Dominique Deckmyn - 23 januari 2026
          </p>

          {/* 🔥 TAGS TOEGEVOEGD */}
          <p className="text-sm text-gray-500 mt-2">
            📌 AI • Programming • Technologie
          </p>
        </div>

        {/* 🔥 AFBEELDING */}
        <img
          src="/images/artikel2.jpg"
          alt="Vibecoding en AI ontwikkeling"
          className="w-full h-auto rounded-xl shadow-sm hover:scale-[1.02] transition duration-300"
        />

        {/* 🔥 BRON */}
        <p className="text-xs text-gray-400 mt-2">
          © De Standaard
        </p>

        {/* PDF */}
        <div className="bg-gray-100 p-4 rounded-lg flex items-center justify-between">
          <span className="text-sm text-gray-600">
            📄 Origineel artikel bekijken
          </span>
          <a
            href="/artikels/artikel2.pdf"
            target="_blank"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition text-sm"
          >
            Open PDF
          </a>
        </div>

        {/* Intro */}
        <p className="text-lg leading-relaxed text-gray-700">
          Vibecoding maakt het mogelijk om met behulp van AI snel applicaties te bouwen.
          Gebruikers hoeven minder technische kennis te hebben en kunnen zich focussen op het eindresultaat.
        </p>

        {/* Highlight */}
        <div className="bg-green-50 border border-green-100 p-6 rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-2xl font-semibold mb-2">
            Wat is vibecoding?
          </h2>
          <p className="text-gray-700">
            AI genereert code op basis van prompts. Hierdoor kunnen zelfs beginners snel
            websites, games en apps ontwikkelen zonder diepgaande programmeerkennis.
          </p>
        </div>

        {/* Extra blok */}
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-sm text-gray-700">
            ⚡ Tools zoals VS Code, GitHub en AI-systemen werken samen om ontwikkeling sneller en toegankelijker te maken.
          </p>
        </div>

        {/* Quote */}
        <blockquote className="border-l-4 border-green-500 pl-4 italic text-gray-700 text-lg bg-white py-2 rounded">
          “De rol van de programmeur verandert fundamenteel.”
        </blockquote>

        {/* Analyse */}
        <div className="border-t pt-6">
          <h2 className="text-2xl font-semibold mb-4">
            UX/UI Analyse
          </h2>

          <h3 className="text-xl font-semibold mb-2">
            Sterke punten
          </h3>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>Duidelijke structuur helpt snelle oriëntatie</li>
            <li>Gebruik van voorbeelden maakt het begrijpelijk</li>
            <li>Korte paragrafen verbeteren scanbaarheid</li>
            <li>Visuele blokken creëren hiërarchie</li>
            <li>Consistente typografie verhoogt leesbaarheid</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">
            Verbeterpunten
          </h3>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>Meer afbeeldingen of visuals toevoegen</li>
            <li>Complexe info beter structureren</li>
            <li>Belangrijke termen visueel highlighten</li>
            <li>Interactieve elementen ontbreken</li>
            <li>Meer kleurgebruik voor nadruk</li>
          </ul>
        </div>

      </section>

    </main>
  );
}