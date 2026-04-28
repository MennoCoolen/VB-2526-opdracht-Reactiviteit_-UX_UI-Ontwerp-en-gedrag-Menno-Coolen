import Header from "@/components/Header/Header";

export default function Artikel3() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <Header />

      {/* CONTENT */}
      <section className="max-w-3xl mx-auto p-8 space-y-8">

        {/* Titel + TAGS */}
        <div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">
            Silicon Valley en de toekomst van AI
          </h1>

          <p className="text-sm text-gray-400">
            Dominique Deckmyn - 13 maart 2026
          </p>

          {/* ✅ ZELFDE STIJL ALS ARTIKEL 1 & 2 */}
          <p className="text-sm text-gray-500 mt-2">
            📌 AI • Ethiek • Technologie
          </p>
        </div>

        {/* AFBEELDING */}
        <img
          src="/images/artikel3.jpg"
          alt="Silicon Valley en AI ontwikkeling"
          className="w-full h-auto rounded-xl shadow-sm hover:scale-[1.02] transition duration-300"
        />

        {/* BRON */}
        <p className="text-xs text-gray-400 mt-2">
          © De Standaard
        </p>

        {/* PDF */}
        <div className="bg-gray-100 p-4 rounded-lg flex items-center justify-between">
          <span className="text-sm text-gray-600">
            📄 Origineel artikel bekijken
          </span>
          <a
            href="/artikels/artikel3.pdf"
            target="_blank"
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition text-sm"
          >
            Open PDF
          </a>
        </div>

        {/* Intro */}
        <p className="text-lg leading-relaxed text-gray-700">
          Technologiebedrijven spelen een steeds grotere rol in AI-ontwikkeling.
          Tegelijk groeit de discussie rond ethiek, macht en regelgeving.
        </p>

        {/* Highlight */}
        <div className="bg-red-50 border border-red-100 p-6 rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-2xl font-semibold mb-2">
            Wat is het probleem?
          </h2>
          <p className="text-gray-700">
            Er ontstaat een spanningsveld tussen innovatie en controle.
            Overheden willen reguleren, terwijl bedrijven hun vrijheid willen behouden.
          </p>
        </div>

        {/* Extra context */}
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-sm text-gray-700">
            ⚖️ Grote techbedrijven hebben steeds meer invloed op maatschappelijke en politieke beslissingen.
          </p>
        </div>

        {/* Quote */}
        <blockquote className="border-l-4 border-red-500 pl-4 italic text-gray-700 text-lg bg-white py-2 rounded">
          “Dit kan een keerpunt zijn voor Silicon Valley.”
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
            <li>Duidelijke hiërarchie in titels</li>
            <li>Logische opbouw van argumentatie</li>
            <li>Goede leesbaarheid door witruimte</li>
            <li>Quotes zorgen voor visuele afwisseling</li>
            <li>Consistente layout</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">
            Verbeterpunten
          </h3>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>Meer visuele elementen toevoegen (afbeeldingen)</li>
            <li>Complexe info beter structureren</li>
            <li>Belangrijke concepten visueel benadrukken</li>
            <li>Meer contrast en kleurgebruik</li>
            <li>Interactieve elementen ontbreken</li>
          </ul>
        </div>

      </section>

    </main>
  );
}