"use client";

export default function SafetySection() {
  const items = [
    {
      title: "Dzieci",
      desc: "Podczas wykonywania zabiegu dzieci nie powinny przebywać w lokalu. Ze względu na stosowane preparaty i sposób aplikacji zaleca się całkowite opuszczenie mieszkania. Powrót możliwy jest dopiero po czasie wskazanym przez technika.",
    },
    {
      title: "Zwierzęta domowe",
      desc: "W trakcie dezynsekcji wszystkie zwierzęta muszą zostać wyprowadzone z mieszkania. Dotyczy to psów, kotów oraz małych zwierząt domowych. Należy również zabezpieczyć akwaria i terraria, aby uniknąć kontaktu z preparatem.",
    },
    {
      title: "Kobiety w ciąży",
      desc: "Dla kobiet w ciąży zaleca się nieprzebywanie w miejscu wykonywania zabiegu. Jest to standardowa procedura bezpieczeństwa, która minimalizuje jakikolwiek kontakt z preparatami i zapewnia pełen komfort.",
    },
  ];

  return (
    <section className="bg-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-inset ring-zinc-200">
            Bezpieczeństwo zabiegu
          </span>

          <h2 className="mt-5 text-2xl font-bold text-zinc-900 sm:text-3xl">
            Bezpieczeństwo domowników
          </h2>

          <p className="mt-3 text-sm leading-6 text-zinc-600">
            Podczas dezynsekcji priorytetem jest ochrona zdrowia mieszkańców oraz zwierząt domowych.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 hover:bg-white transition"
            >
              <h3 className="text-lg font-semibold text-zinc-900">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-700">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}