export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* TŁO */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid min-h-[75vh] items-center gap-16 py-12 lg:grid-cols-2">
          {/* LEWA STRONA */}
          <div>
        <div className="mb-6 hidden lg:inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
  ✓ Bezpłata wycena usuwania pluskiew nawet w ciągu 5 minut.
</div>

            <h2 className="mb-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">
              Skuteczne
              <span className="block text-blue-600">
                usuwanie pluskiew.
              </span>
              Dezynsekcja mieszkań/firm.
            </h2>

            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-600">
             Usuwamy pluskwy, prusaki i karaluchy z mieszkań, domów, hoteli oraz firm. Dojeżdżamy często jeszcze tego samego dnia i zapewniamy gwarancję skuteczności.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
<a
  href="tel:+48572512543"
  className="rounded-xl bg-blue-600 px-7 py-4 text-center font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
>
  Zadzwoń: 572 512 543
</a>

<a
  href="mailto:kontakt@zeropluskiew.pl"
  className="rounded-xl border border-slate-300 bg-white px-7 py-4 text-center font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
>
  kontakt@zeropluskiew.pl
</a>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium text-slate-600">
              <span>✓ Dojazd często tego samego dnia</span>
              <span>✓ Dyskretna obsługa, nieoznakowany samochód</span>
              <span>✓ Gwarancja skuteczności na okres 6 miesięcy</span>
              <span>✓ Zadzwoń o dowolnej porze 24/7</span>
            </div>

            <div className="mt-12 border-t border-slate-200 pt-8">
              <div className="grid grid-cols-3 gap-4">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1">
                  <img
                    src="/images/pluskwa_stalowa_wola.jpg"
                    alt="Pluskwa domowa"
                    className="h-28 w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1">
                  <img
                    src="/images/prusak_stalowa_wola.webp"
                    alt="Prusak"
                    className="h-28 w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1">
                  <img
                    src="/images/dezyfekcja_stalowa_wola.webp"
                    alt="Dezynsekcja"
                    className="h-28 w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

         {/* PRAWA STRONA */}
<div className="relative hidden lg:block">
            <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl">
              <img
                src="/images/hero.png"
                alt="Usuwanie pluskiew"
                className="h-[620px] w-full object-cover"
              />
            </div>

            {/* OBSŁUGIWANY OBSZAR */}
            <div className="relative z-20 mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
              <p className="text-xs uppercase tracking-wide text-slate-500">
                OBSŁUGIWANY OBSZAR
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Świadczymy usługi usuwania pluskiew w{" "}
                <a href="/pluskwy/rzeszow" className="text-blue-600 hover:underline">
                  Rzeszowie
                </a>
                ,{" "}
                <a href="/pluskwy/stalowawola" className="text-blue-600 hover:underline">
                  Stalowej Woli
                </a>
                ,{" "}
                <a href="/pluskwy/sandomierz" className="text-blue-600 hover:underline">
                  Sandomierzu
                </a>
                ,{" "}
                <a href="/pluskwy/lublin" className="text-blue-600 hover:underline">
                  Lublinie
                </a>
                ,{" "}
                <a href="/pluskwy/krasnik" className="text-blue-600 hover:underline">
                  Kraśniku
                </a>
                ,{" "}
                <a
                  href="/pluskwy/ostrowiecswietokrzyski"
                  className="text-blue-600 hover:underline"
                >
                  Ostrowcu Świętokrzyskim
                </a>
                ,{" "}
                <a href="/pluskwy/bilgoraj" className="text-blue-600 hover:underline">
                  Biłgoraju
                </a>
                ,{" "}
                <a href="/pluskwy/tarnobrzeg" className="text-blue-600 hover:underline">
                  Tarnobrzegu
                </a>
                ,{" "}
                <a href="/pluskwy/lezajsk" className="text-blue-600 hover:underline">
                  Leżajsku
                </a>
                ,{" "}
                <a href="/pluskwy/nisko" className="text-blue-600 hover:underline">
                  Nisku
                </a>{" "}
                oraz okolicznych miejscowościach.
              </p>
            </div>

            {/* EFEKTY */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}