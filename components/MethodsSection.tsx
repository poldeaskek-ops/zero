"use client";

export default function MethodsSection() {
  const methods = [
    {
      title: "Zwalczanie pluskiew - parowanie, ULV, oprysk, metoda łączona",
      pests: "Pluskwy domowe",
      desc: "Zwalczanie pluskiew wymaga precyzyjnego i wieloetapowego działania, ponieważ owady te ukrywają się głęboko w szczelinach ścian, łóżek, materaców, tapicerowanych mebli oraz listew przypodłogowych. Stosujemy profesjonalne metody chemiczne oraz opryskowe, które pozwalają skutecznie dotrzeć do wszystkich miejsc bytowania pluskiew i przerwać ich cykl rozwojowy. Dzięki temu eliminujemy nie tylko dorosłe osobniki, ale również larwy i jaja.",
    },
    {
      title: "Zwalczanie prusaków - Żelowanie, Zamgławianie ULV, Oprysk",
      pests: "Prusaki",
      desc: "Prusaki to jedne z najszybciej rozmnażających się szkodników, które najczęściej pojawiają się w kuchniach, łazienkach oraz pomieszczeniach o podwyższonej wilgotności. Stosujemy skuteczne metody żelowe, które działają na zasadzie tzw. efektu domina – przenoszone są w kolonii, eliminując całe gniazdo. Uzupełniamy je opryskami kontaktowymi, co pozwala na szybkie ograniczenie populacji i trwałe pozbycie się problemu.",
    },
    {
      title: "Zwalczanie karaluchów - Zamgławianie ULV, Oprysk szczegółowy, Żelowanie",
      pests: "Karaluchy",
      desc: "Karaluchy są wyjątkowo odporne i potrafią przetrwać nawet w bardzo trudnych warunkach, dlatego ich skuteczne zwalczanie wymaga kompleksowego i profesjonalnego podejścia. Stosujemy sprawdzone metody dezynsekcji, łącząc różne techniki oraz preparaty, aby dotrzeć do wszystkich miejsc, w których mogą ukrywać się owady. Działamy nie tylko na dorosłe osobniki, ale również na jaja i młode stadia rozwojowe, dzięki czemu skutecznie przerywamy cykl rozmnażania i minimalizujemy ryzyko ponownego pojawienia się problemu.",
    },
    {
      title: "Kompleksowa dezynsekcja",
      pests: "Pluskwy, karaluchy, prusaki",
      desc: "Masz problem z pluskwami, karaluchami lub prusakami? Oferujemy kompleksową dezynsekcję mieszkań, domów, lokali użytkowych oraz obiektów przemysłowych. Działamy na terenie Rzeszowa, Stalowej Woli, Sandomierza, Lublina, Kraśnika, Ostrowca Świętokrzyskiego, Biłgoraja, Tarnobrzega, Leżajska, Niska oraz okolicznych miejscowości. Każde zlecenie analizujemy indywidualnie, dobierając metodę do stopnia infestacji oraz rodzaju obiektu, aby zapewnić maksymalną skuteczność i bezpieczeństwo.",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Profesjonalne metody zwalczania szkodników
          </span>

          <h2 className="mt-5 text-3xl font-bold text-zinc-900 sm:text-4xl">
            Skuteczna dezynsekcja: pluskwy, prusaki i karaluchy
          </h2>

          <p className="mt-4 leading-7 text-zinc-600">
            Zapewniamy profesjonalne zwalczanie szkodników z wykorzystaniem
            sprawdzonych i bezpiecznych metod dezynsekcji. Każde zlecenie
            traktujemy indywidualnie, analizując skalę problemu oraz warunki w
            obiekcie. Dzięki temu możemy dobrać najskuteczniejsze rozwiązanie i
            zapewnić długotrwały efekt.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {methods.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition-all duration-300 hover:border-blue-600 hover:bg-white hover:shadow-xl"
            >
              <h3 className="text-xl font-semibold text-zinc-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-blue-600">
                Dotyczy: {item.pests}
              </p>

              <p className="mt-4 leading-7 text-zinc-700">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}