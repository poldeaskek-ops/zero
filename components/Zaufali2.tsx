export default function StatsSection() {
  return (
    <section className="bg-zinc-50 py-5 pt-14 relative">

      {/* SUBTELNY SEPARATOR Z ODSTĘPEM OD GÓRY */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-14 h-[2px] bg-zinc-300/60 rounded-full" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEWA STRONA */}
          <div>
            <h2 className="text-4xl font-extrabold text-zinc-900">
              Wysoka skuteczność dezynsekcji i dezynfekcji
            </h2>

            <p className="mt-5 text-lg text-zinc-600 leading-7">
              Działamy szybko i skutecznie, eliminując problem u źródła, a nie tylko jego skutki.
              Każde zlecenie traktujemy indywidualnie, dobierając metody do konkretnej sytuacji i warunków.
            </p>

            <p className="mt-4 text-lg text-zinc-600 leading-7">
              Specjalizujemy się przede wszystkim w zwalczaniu{" "}
              <span className="font-semibold text-zinc-900">
                pluskiew, karaluchów (prusaków) oraz innych insektów biegających
              </span>.
              Dzięki temu możemy działać szybciej i skuteczniej w najczęstszych przypadkach.
            </p>

<p className="mt-6 text-lg text-zinc-900">
  Kontakt:{" "}
  <a
    href="tel:+48732514908"
    className="font-semibold text-blue-600 hover:underline"
  >
    +48 732 514 908
  </a>
</p>
          </div>

          {/* PRAWA STRONA */}
          <div className="space-y-6">

            <div className="flex items-start justify-between border-b border-zinc-200 pb-5 gap-6">
              <div>
                <p className="text-4xl font-black text-blue-600">100% </p>
                <p className="mt-1 font-semibold text-zinc-900">Zaangażowania</p>
              </div>
              <p className="text-zinc-600 text-sm leading-6 text-right max-w-sm">
               Każde zgłoszenie traktujemy priorytetowo, dbając o skuteczność, bezpieczeństwo oraz komfort naszych klientów. Naszym celem jest skuteczne rozwiązanie problemu przy zachowaniu pełnego bezpieczeństwa
              </p>
            </div>

            <div className="flex items-start justify-between border-b border-zinc-200 pb-5 gap-6">
              <div>
                <p className="text-4xl font-black text-blue-600">95%</p>
                <p className="mt-1 font-semibold text-zinc-900">Skuteczność</p>
              </div>
              <p className="text-zinc-600 text-sm leading-6 text-right max-w-sm">
                Wysoka efektywność stosowanych metod dezynsekcji i dezynfekcji, takich jak oprysk chemiczny, zamgławianie ULV, żelowanie oraz działania precyzyjne dostosowane do rodzaju szkodnika i stopnia infestacji.
              </p>
            </div>

            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-4xl font-black text-blue-600">24h</p>
                <p className="mt-1 font-semibold text-zinc-900">Czas reakcji</p>
              </div>
              <p className="text-zinc-600 text-sm leading-6 text-right max-w-sm">
                Szybki dojazd do klienta. W wielu przypadkach realizujemy usługę jeszcze tego samego dnia od zgłoszenia.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}