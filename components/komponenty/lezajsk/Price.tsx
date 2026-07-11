export default function PricingPreview() {
  const prices = [
    {
      title: "Usuwanie pluskiew",
      price: "od 350 zł",
      desc: "Skuteczna likwidacja pluskiew w mieszkaniach, domach, hotelach oraz innych obiektach.",
    },
    {
      title: "Prusaki i karaczany",
      price: "od 250 zł",
      desc: "Profesjonalna dezynsekcja prusaków i karaczanów w lokalach mieszkalnych i użytkowych.",
    },
    {
      title: "Dezynsekcja",
      price: "od 250 zł",
      desc: "Usuwanie owadów biegających i latających z wykorzystaniem sprawdzonych metod.",
    },
    {
      title: "Zamgławianie ULV",
      price: "od 350 zł",
      desc: "Nowoczesna metoda stosowana przy zwalczaniu owadów oraz dezynfekcji pomieszczeń.",
    },
  ];

  return (
    <section className="pt-16 pb-20 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Cennik usług ZeroPluskiew.pl
          </h2>

          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Oferujemy profesjonalne usługi dezynsekcji na terenie <strong>Leżajska</strong> i pobliskich miejscowości.
            Przedstawione ceny mają charakter orientacyjny – końcowy koszt ustalany jest na podstawie rodzaju szkodnika, wielkości obiektu oraz zakresu prac.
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
                  Usługa DDD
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
                  Szybka wycena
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
            Od czego zależy cena usługi?
          </h3>

          <p className="mt-5 leading-8 text-zinc-600">
            Koszt dezynsekcji ustalany jest indywidualnie i zależy przede wszystkim od gatunku szkodników,
            wielkości zabezpieczanej powierzchni oraz stopnia rozwoju infestacji. Dzięki wcześniejszej ocenie
            sytuacji możemy dobrać odpowiednią metodę, co przekłada się na wysoką skuteczność i optymalny koszt realizacji.
          </p>

          <p className="mt-4 leading-8 text-zinc-600">
            Realizujemy usługi dla klientów prywatnych, przedsiębiorstw, hoteli, lokali gastronomicznych,
            wspólnot mieszkaniowych oraz instytucji publicznych. Działamy na terenie Leżajska oraz okolicznych
            miejscowości, zapewniając bezpłatną wycenę i szybkie terminy realizacji.
          </p>
        </div>
      </div>
    </section>
  );
}