export default function PricingPreview() {
  const prices = [
    {
      title: "Usuwanie pluskiew",
      price: "od 350 zł",
      desc: "Profesjonalne zwalczanie pluskiew w mieszkaniach, domach, hotelach i pensjonatach.",
    },
    {
      title: "Prusaki i karaluchy",
      price: "od 250 zł",
      desc: "Skuteczne usuwanie prusaków i karaluchów z mieszkań, restauracji oraz lokali usługowych.",
    },
    {
      title: "Dezynsekcja",
      price: "od 250 zł",
      desc: "Likwidacja owadów biegających i latających metodami bezpiecznymi dla domowników.",
    },
    {
      title: "Oprysk ULV",
      price: "od 350 zł",
      desc: "Zamgławianie ULV stosowane przy silnych infestacjach oraz dezynfekcji pomieszczeń.",
    },
  ];

  return (
    <section className="pt-16 pb-20 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Cennik ZeroPluskiew.pl
          </h2>

          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Oferujemy profesjonalne usługi dezynsekcji, dezynfekcji na terenie <strong>Stalowej Woli</strong> i okolic.
            Poniższy cennik ma charakter orientacyjny – końcowa cena zależy od
            rodzaju szkodnika, wielkości obiektu oraz stopnia infestacji.
          </p>

          <p className="mt-4 text-zinc-600">
            📞 Zadzwoń po darmową wycenę:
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
                  Darmowa wycena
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
            Ile kosztuje dezynsekcja?
          </h3>

          <p className="mt-5 leading-8 text-zinc-600">
            Cena usługi zależy przede wszystkim od rodzaju owadów, powierzchni
            mieszkania lub lokalu oraz stopnia ich występowania. W przypadku
            usuwania pluskiew, prusaków, karaluchów czy innych insektów zawsze
            dobieramy odpowiednią metodę zwalczania, aby uzyskać najwyższą
            skuteczność.
          </p>

          <p className="mt-4 leading-8 text-zinc-600">
            Obsługujemy klientów indywidualnych, firmy, wspólnoty mieszkaniowe,
            hotele, restauracje oraz obiekty użyteczności publicznej na terenie
            <strong> Stalowej Woli</strong>, Niska, Sandomierza, Tarnobrzega i
            okolic. Każda wycena jest bezpłatna a dojazd na terenie Stalowej
            Woli wliczony w cenę.
          </p>
        </div>
      </div>
    </section>
  );
}