export default function CityHero({
  city = "Stalowa Wola",
}: {
  city?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-slate-950 pb-16 text-white lg:pb-24">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-sky-500/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.25),transparent_55%)]" />

      {/* Soft overlay */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid min-h-[70vh] items-start gap-14 py-14 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <h1 className="mb-6 text-4xl font-black leading-tight lg:text-5xl">
              Skuteczne{" "}
              <span className="text-rose-400">usuwanie pluskiew</span>{" "}
              <span className="font-semibold text-slate-200">
                {city} – szybka dezynsekcja.
              </span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-300">
              Zajmujemy się kompleksowym zwalczaniem{" "}
              <strong className="text-white">pluskiew domowych</strong>, a także
              prusaków i karaluchów na terenie{" "}
              <strong className="text-white">{city}</strong>. Działamy sprawnie,
              dojeżdżamy szybko i skutecznie eliminujemy problem już po 1–2
              zabiegach, dbając o pełną dyskrecję i bezpieczeństwo domowników.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+48500500500"
                className="rounded-xl bg-blue-600 px-7 py-4 text-center font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Zadzwoń teraz: +48 500 500 500
              </a>

              <a
                href="#obszar-dzialania"
                className="rounded-xl border border-blue-400/30 bg-white/5 px-7 py-4 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Sprawdź obszar działania
              </a>
            </div>

            {/* GALERIA */}
            <div className="mt-12 border-t border-blue-400/20 pt-8">
              <div className="grid grid-cols-3 gap-4">
                <div className="overflow-hidden rounded-2xl border border-blue-400/20 bg-white/5 shadow-lg transition duration-300 hover:-translate-y-1">
                  <img
                    src="/images/pluskwa_stalowa_wola.jpg"
                    alt="Pluskwa domowa"
                    className="h-28 w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border border-blue-400/20 bg-white/5 shadow-lg transition duration-300 hover:-translate-y-1">
                  <img
                    src="/images/prusak_stalowa_wola.webp"
                    alt="Prusak"
                    className="h-28 w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border border-blue-400/20 bg-white/5 shadow-lg transition duration-300 hover:-translate-y-1">
                  <img
                    src="/images/dezyfekcja_stalowa_wola.webp"
                    alt={`Dezynsekcja ${city}`}
                    className="h-28 w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium text-slate-300">
              <span>✓ Szybkie interwencje w {city}</span>
              <span>✓ Pełna dyskrecja i anonimowość</span>
              <span>✓ Skuteczność potwierdzona praktyką</span>
              <span>✓ Kontakt 24/7</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            <div className="overflow-hidden rounded-[32px] border border-blue-400/20 bg-white/5 shadow-2xl backdrop-blur">
              <img
                src="/images/dez.png"
                alt={`Dezynsekcja i usuwanie pluskiew ${city}`}
                className="h-[560px] w-full object-cover"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-blue-400/20 bg-white/5 p-5 shadow-lg backdrop-blur">
              <p className="text-xs uppercase tracking-wide text-blue-200">
                OBSZAR DZIAŁANIA
              </p>

              <p className="mt-2 text-sm text-slate-300">
                Obsługujemy {city} oraz pobliskie miejscowości. Zapewniamy szybki
                dojazd do klientów indywidualnych, firm, hoteli i wspólnot
                mieszkaniowych, zawsze z pełną dyskrecją.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}