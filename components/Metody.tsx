export default function PricingPreview() {
  const prices = [
    {
      title: "Usuwanie pluskiew",
      price: "od 300 zł",
      desc: "Mieszkania, domy, hotele",
      features: [
        "Inspekcja miejsca",
        "Dobór metody zwalczania",
        "Oprysk kontaktowy",
        "Możliwość powtórki",
      ],
    },
    {
      title: "Prusaki i karaluchy",
      price: "od 180–250 zł",
      desc: "Kuchnie, łazienki, lokale",
      features: [
        "Identyfikacja źródła",
        "Żelowanie i oprysk",
        "Zabezpieczenie newralgicznych miejsc",
      ],
    },
    {
      title: "Dezynsekcja",
      price: "od 200 zł",
      desc: "Owady biegające i latające",
      features: [
        "Zwalczanie mrówek i much",
        "Oprysk powierzchniowy",
        "Działanie prewencyjne",
      ],
    },
    {
      title: "Oprysk ULV",
      price: "od 200–300 zł",
      desc: "Silne infestacje i dezynfekcja",
      features: [
        "Zamgławianie ULV",
        "Penetracja trudno dostępnych miejsc",
        "Silne działanie biobójcze",
      ],
    },
  ];

  return (
    <section id="cennik" className="bg-white pt-12 pb-16 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-12 max-w-2xl">
          <h3 className="text-3xl font-extrabold text-zinc-900">
            Cennik usług DDD – szybka wycena telefoniczna
          </h3>

          <p className="mt-3 text-zinc-600 text-base">
            Orientacyjne ceny usług. Finalna wycena zależy od skali problemu i rodzaju obiektu.
          </p>

          <p className="mt-2 text-sm font-semibold text-blue-600">
            📞 Zadzwoń: 555 555 555
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {prices.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg"
            >
              {/* TITLE */}
              <h4 className="text-lg font-bold text-zinc-900">
                {item.title}
              </h4>

              <p className="mt-1 text-sm text-zinc-500">
                {item.desc}
              </p>

              {/* PRICE */}
              <p className="mt-4 text-2xl font-extrabold text-blue-600">
                {item.price}
              </p>

              {/* FEATURES */}
              <ul className="mt-4 space-y-2 text-sm text-zinc-600">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="text-blue-600">•</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-6 text-sm font-semibold text-blue-600">
                Zapytaj o szczegóły →
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}