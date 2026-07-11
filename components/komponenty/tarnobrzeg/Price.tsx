export default function PricingPreview() {
  const prices = [
    {
      title: "Usuwanie pluskiew",
      price: "od 350 zł",
      desc: "Skuteczna likwidacja pluskiew w mieszkaniach, domach, hotelach oraz obiektach noclegowych.",
    },
    {
      title: "Zwalczanie prusaków",
      price: "od 250 zł",
      desc: "Profesjonalna eliminacja prusaków i karaluchów z lokali mieszkalnych oraz użytkowych.",
    },
    {
      title: "Kompleksowa dezynsekcja",
      price: "od 250 zł",
      desc: "Usuwanie owadów biegających i latających z wykorzystaniem sprawdzonych metod DDD.",
    },
    {
      title: "Zamgławianie ULV",
      price: "od 350 zł",
      desc: "Nowoczesna metoda stosowana przy większych infestacjach oraz dezynfekcji pomieszczeń.",
    },
  ];

  return (
    <section className="pt-16 pb-20 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Cennik usług DDD – Tarnobrzeg
          </h2>

          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Świadczymy profesjonalne usługi zwalczania owadów na terenie
            <strong> Tarnobrzega</strong> i okolicznych miejscowości.
            Podane kwoty są orientacyjne – końcowy koszt ustalany jest po
            ocenie rodzaju szkodników, powierzchni obiektu oraz stopnia infestacji.
          </p>

          <p className="mt-4 text-zinc-600">
            📞 Skontaktuj się i otrzymaj bezpłatną wycenę:
            <span className="ml-2 font-bold text-blue-600 text-lg">
              555 555 555
            </span>
          </p>
        </div>

        {/* GRID */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {prices.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-2xl"
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-50 blur-3xl transition-all duration-300 group-hover:bg-blue-100" />

              <div className="relative">
                <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  Usługi DDD
                </span>

                <h3 className="mt-3 text-xl font-bold text-zinc-900 group-hover:text-blue-600">
                  {item.title}
                </h3>

                <p className="mt-5 text-3xl font-extrabold text-blue-600">
                  {item.price}
                </p>

                <p className="mt-4 text-sm leading-6 text-zinc-600">
                  {item.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-blue-600">
                  Zapytaj o cenę
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEO */}
        <div className="mt-16 max-w-5xl">
          <h3 className="text-2xl font-bold text-zinc-900">
            Od czego zależy koszt usuwania pluskiew?
          </h3>

          <p className="mt-5 leading-8 text-zinc-600">
            Cena dezynsekcji ustalana jest indywidualnie i zależy od kilku
            czynników, między innymi wielkości obiektu, liczby pomieszczeń,
            rodzaju owadów oraz stopnia ich rozprzestrzenienia. Przed
            rozpoczęciem prac dobieramy odpowiednią metodę, aby osiągnąć
            możliwie najwyższą skuteczność już podczas pierwszej wizyty.
          </p>

          <p className="mt-4 leading-8 text-zinc-600">
            Obsługujemy klientów prywatnych, firmy, wspólnoty mieszkaniowe,
            hotele, pensjonaty oraz lokale gastronomiczne na terenie
            Tarnobrzega i okolic. Oferujemy bezpłatną wycenę oraz szybkie
            terminy realizacji, a dojazd na terenie miasta często zawarty jest
            w cenie usługi.
          </p>
        </div>
      </div>
    </section>
  );
}