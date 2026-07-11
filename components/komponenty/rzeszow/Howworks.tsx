import React from "react";
import { CheckCircle, Phone } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title:
        "1. Dokładna analiza problemu i identyfikacja miejsc występowania infestacji",
      desc: "Każde zlecenie zaczynamy od oceny skali infestacji, identyfikacji miejsc występowania oraz warunków sprzyjających bytowaniu pluskiew.",
    },
    {
      title: "2. Wybór skutecznej metody eliminacji szkodników",
      desc: "Na podstawie inspekcji dobieramy metodę zwalczania – np. oprysk chemiczny lub zamgławianie ULV – dopasowaną do skali problemu i warunków w obiekcie.",
    },
    {
      title: "3. Fachowe zwalczanie pluskiew",
      desc: "Przeprowadzamy zabieg obejmujący wszystkie możliwe miejsca bytowania pluskiew, m.in. materace, ramy łóżek, meble tapicerowane, listwy przypodłogowe oraz szczeliny w ścianach.",
    },
    {
      title:
        "4. Kompleksowa eliminacja wszystkich stadiów rozwoju i kolonii",
      desc: "Usuwamy zarówno dorosłe osobniki, jak i jaja oraz stadia rozwojowe, co skutecznie przerywa cykl życia pluskiew i zmniejsza ryzyko ich powrotu.",
    },
    {
      title: "5. Ocena skuteczności i zalecenia pozabiegowe",
      desc: "Po zakończeniu prac przekazujemy zalecenia dotyczące dalszego postępowania oraz, w razie potrzeby, wykonujemy kontrolę skuteczności dezynsekcji.",
    },
  ];

  return (
    <section className="mt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          {/* LEWA STRONA */}
          <div className="flex h-full flex-col justify-between">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight text-zinc-900">
                Jak przebiega profesjonalne{" "}
                <strong>usuwanie pluskiew z mieszkania?</strong>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-zinc-600">
                Skuteczne zwalczanie pluskiew wymaga nie tylko odpowiednich
                preparatów, ale przede wszystkim wiedzy oraz dokładnego
                zlokalizowania wszystkich miejsc ich bytowania. Owady te
                potrafią ukrywać się w bardzo trudno dostępnych przestrzeniach,
                takich jak szczeliny mebli, materace, listwy przypodłogowe czy
                przestrzenie za tapetami, co sprawia, że samodzielne działania
                zazwyczaj nie przynoszą trwałych efektów.
              </p>

              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Profesjonalna dezynsekcja obejmuje wszystkie etapy rozwoju
                pluskiew — od jaj, przez nimfy, aż po dorosłe osobniki. Jest to
                kluczowe, ponieważ wiele dostępnych preparatów nie działa na
                jaja, co może prowadzić do ponownego pojawienia się problemu po
                krótkim czasie.
              </p>

              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Dobór metody zwalczania uzależniony jest od stopnia infestacji
                oraz warunków panujących w danym pomieszczeniu. Dzięki temu
                możliwe jest dotarcie do rzeczywistych miejsc bytowania owadów,
                a nie tylko tych widocznych.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">

              <h3 className="mt-2 text-2xl font-bold text-zinc-900">
                Zadzwoń i umów szybką interwencję
              </h3>

            <a
  href="tel:+48123456789"
  className="mt-5 inline-flex items-center gap-3 rounded-xl border border-green-300 bg-white px-4 py-4 text-lg font-bold text-zinc-900 shadow-sm transition hover:border-green-500"
>
  <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
    Rzeszów
  </span>

  <Phone size={20} className="text-green-600" />

  <span>+48 123 456 789</span>
</a>
            </div>
          </div>

          {/* PRAWA STRONA */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <CheckCircle className="mt-1 shrink-0 text-green-600" />
                <div>
                  <h3 className="font-semibold leading-snug text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}