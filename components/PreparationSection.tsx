"use client";

export default function PreparationSection() {
  const steps = [
    {
      title: "Przygotuj powierzchnie",
      desc: "Zadbaj o czystość w kuchni i innych pomieszczeniach. Umyj blaty, stoły oraz podłogi, usuń okruchy i resztki jedzenia.",
    },
    {
      title: "Zabezpiecz żywność i naczynia",
      desc: "Produkty spożywcze schowaj do szczelnych pojemników lub lodówki. Naczynia zabezpiecz lub usuń z otwartych przestrzeni.",
    },
    {
      title: "Udostępnij miejsca bytowania",
      desc: "Odsuń meble od ścian i zapewnij dostęp do listew przypodłogowych oraz szczelin.",
    },
    {
      title: "Zadbaj o bezpieczeństwo domowników",
      desc: "W trakcie zabiegu opuść mieszkanie wraz z dziećmi i zwierzętami.",
    },
  ];

  return (
    <section className="bg-white pt-12 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-zinc-100 px-4 py-1 text-xs font-medium text-zinc-700 ring-1 ring-inset ring-zinc-200">
            Przygotowanie do zabiegu
          </span>

          <h2 className="mt-5 text-3xl font-bold text-zinc-900 sm:text-4xl">
            Jak przygotować mieszkanie do dezynsekcji
          </h2>

          <p className="mt-4 text-zinc-600 leading-7">
            Odpowiednie przygotowanie mieszkania ma kluczowe znaczenie dla skuteczności zabiegu.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map((item, i) => (
            <div
              key={i}
              className="rounded-3xl border border-zinc-200 bg-zinc-50 p-7 transition hover:bg-white hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white text-sm font-semibold">
                  {i + 1}
                </span>

                <h3 className="text-lg font-semibold text-zinc-900">
                  {item.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-6 text-zinc-700">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 rounded-3xl border border-zinc-200 bg-zinc-50 p-8 text-center">
          <h3 className="text-xl font-semibold text-zinc-900">
            Potrzebujesz pomocy?
          </h3>

          <p className="mt-4 text-sm leading-7 text-zinc-600 max-w-2xl mx-auto">
            Jeśli masz pytania lub chcesz poznać koszt usługi, skontaktuj się z nami.
          </p>

      <p className="mt-6 text-base font-semibold text-zinc-900">
  Zadzwoń:{" "}
  <a href="tel:500500500" className="font-bold text-blue-600 hover:text-blue-700">
    500 500 500
  </a>
</p>
        </div>

      </div>
    </section>
  );
}