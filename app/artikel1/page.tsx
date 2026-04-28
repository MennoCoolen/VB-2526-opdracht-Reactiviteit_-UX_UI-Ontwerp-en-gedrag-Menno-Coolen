import Header from "@/components/Header/Header";

export default function Artikel1() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <Header />

      {/* CONTENT */}
      <section className="max-w-3xl mx-auto p-8 space-y-8">

        {/* Titel + Tags */}
        <div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">
            Leidt AI-slop tot de dood van sociale media?
          </h1>

          <p className="text-sm text-gray-400">
            Dominique Deckmyn - 2 januari 2026
          </p>

          {/* 🔥 TAGS */}
          <p className="text-sm text-gray-500 mt-2">
            📌 AI • Sociale media • Technologie
          </p>
        </div>

        {/* 🔥 AFBEELDING */}
        <img
          src="/images/artikel1.jpg"
          alt="AI gegenereerde content op sociale media"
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
            href="/artikels/artikel1.pdf"
            target="_blank"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
          >
            Open PDF
          </a>
        </div>

        {/* Intro */}
        <p className="text-lg leading-relaxed text-gray-700">
          Sociale media slibben snel dicht met AI-gegenereerde content.
          Video’s tonen mensen die niet bestaan en gebeurtenissen die nooit plaatsvonden.
        </p>

        {/* Highlight */}
        <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl shadow-sm hover:shadow-md transition">
          <h2 className="text-2xl font-semibold mb-2">
            Wat gebeurt er?
          </h2>
          <p className="text-gray-700">
            Algoritmes tonen steeds vaker emotionele content, wat kan leiden tot polarisatie en een vertekend wereldbeeld.
          </p>
        </div>

        {/* Quote */}
        <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700 text-lg bg-white py-2 rounded">
          “Wat is nog sociaal aan sociale media?”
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
            <li>Duidelijke titel trekt aandacht</li>
            <li>Korte alinea’s verbeteren leesbaarheid</li>
            <li>Logische structuur</li>
            <li>Goede typografie</li>
            <li>Voldoende witruimte</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">
            Verbeterpunten
          </h3>
          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>Meer visuele elementen toevoegen</li>
            <li>Betere scanbaarheid met tussenkoppen</li>
            <li>Quotes sterker visueel maken</li>
            <li>Meer kleurgebruik voor hiërarchie</li>
            <li>Interactie toevoegen (links/video)</li>
          </ul>
        </div>

      </section>

    </main>
  );
}