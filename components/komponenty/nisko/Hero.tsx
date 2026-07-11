export default function CityHero({ city = "Nisko" }: { city?: string }) {
  return (
    <header className="relative mt-8 overflow-hidden bg-slate-950 text-white lg:mt-12 pb-16 lg:pb-24">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-sky-500/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.25),transparent_55%)]" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid min-h-[70vh] items-start gap-14 py-14 lg:grid-cols-2">

          {/* LEFT */}
          <div>

            <div className="mb-6 inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-200">
              ✓ Profesjonalna dezynsekcja – {city} i okolice
            </div>

            <h1 className="mb-6 text-4xl font-black leading-tight lg:text-5xl">
              Skuteczne{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                usuwanie pluskiew
              </span>{" "}
              <span className="text-slate-200 font-semibold">
                w {city} – szybka i dyskretna pomoc w domu
              </span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-300">
              Oferujemy kompleksowe zwalczanie pluskiew domowych na terenie{" "}
              <strong className="text-white">{city}</strong> i okolic.
              Każde zgłoszenie traktujemy indywidualnie – zaczynamy od dokładnej analizy
              sytuacji, aby dobrać najskuteczniejszą metodę działania.
              Pracujemy tak, aby problem został rozwiązany możliwie szybko,
              bez konieczności wielokrotnych wizyt.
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

            <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium text-slate-300">
              <span>✓ Dojazd w {city} nawet tego samego dnia</span>
              <span>✓ Pełna dyskrecja i anonimowość</span>
              <span>✓ Skuteczność już po 1–2 zabiegach</span>
              <span>✓ Kontakt dostępny 24/7</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">

            <div className="overflow-hidden rounded-[32px] border border-blue-400/20 bg-white/5 shadow-2xl backdrop-blur">
              <img
                src="/images/dez.png"
                alt={`Profesjonalne usuwanie pluskiew ${city}`}
                className="h-[560px] w-full object-cover"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-blue-400/20 bg-white/5 p-5 shadow-lg backdrop-blur">
              <p className="text-xs uppercase tracking-wide text-blue-200">
                Zakres usług
              </p>

              <p className="mt-2 text-sm text-slate-300">
                Działamy na terenie {city} oraz całego regionu. Obsługujemy klientów indywidualnych,
                wspólnoty mieszkaniowe, firmy oraz obiekty noclegowe.
                Każde zlecenie realizujemy z naciskiem na skuteczność i bezpieczeństwo domowników.
              </p>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}