import React from "react";
import { CheckCircle } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Ocena problemu i identyfikacja miejsc występowania szkodników",
      desc: "Każdą realizację rozpoczynamy od inspekcji miejsca występowania pluskiew. Oceniając skalę, lokalizujemy ich kryjówki, określamy stopień rozprzestrzenienia oraz identyfikujemy czynniki sprzyjające ich dalszemu rozwojowi.",
    },
    {
      title: "2. Dobór optymalnej metody eliminacji szkodników",
      desc: "Na podstawie przeprowadzonej inspekcji dobieramy najskuteczniejszą metodę zwalczania, dopasowaną do skali infestacji i warunków panujących w obiekcie.",
    },
    {
      title: "3. Profesjonalne usuwanie pluskiew",
      desc: "Wykonujemy kompleksową dezynsekcję, docierając do wszystkich miejsc, w których mogą ukrywać się pluskwy. Zabieg obejmuje zarówno widoczne powierzchnie, jak i trudno dostępne kryjówki.",
    },
    {
      title: "4. Eliminacja dorosłych osobników, nimf i jaj",
      desc: "Usuwamy wszystkie stadia rozwoju pluskiew – od dorosłych osobników po jaja i nimfy. Przerywamy cykl rozwojowy i minimalizujemy ryzyko ponownej infestacji.",
    },
    {
      title: "5. Kontrola skuteczności oraz zalecenia po zabiegu",
      desc: "Po zakończeniu zabiegu przekazujemy zalecenia, które pomagają utrzymać jego skuteczność. W razie potrzeby wykonujemy również kontrolę efektów.",
    },
  ];

  return (
    <section className="mt-12 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div className="flex flex-col h-full">
            <div>
              <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
                Zwalczanie pluskiew – <strong>jak przebiega cały proces?</strong>
              </h2>

              <p className="mt-6 text-zinc-600 leading-relaxed text-base">
                Skuteczne zwalczenie pluskiew wymaga nie tylko odpowiednich preparatów,
                ale przede wszystkim wiedzy i dokładnego zlokalizowania wszystkich miejsc ich bytowania.
                Owady te potrafią ukrywać się w bardzo trudno dostępnych przestrzeniach,
                takich jak szczeliny mebli, materace, listwy przypodłogowe czy przestrzenie za tapetami.
              </p>

              <p className="mt-4 text-zinc-600 leading-relaxed text-base">
                Profesjonalna dezynsekcja pozwala działać na wszystkich etapach rozwoju pluskiew —
                od jaj, przez nimfy, aż po dorosłe osobniki. Dobór metody zwalczania zależy od skali infestacji oraz warunków panujących w pomieszczeniu.

              </p>
              <p className="mt-4 text-zinc-600 leading-relaxed text-base mb-10">
                Celem przeprowadzonego zabiegu jest całkowite przerwanie cyklu rozwojowego pluskiew oraz wyeliminowanie wszystkich ich stadiów – od jaj i nimf po dorosłe osobniki. Dzięki kompleksowemu podejściu znacząco zmniejszamy ryzyko ponownego pojawienia się szkodników i zapewniamy długotrwałą skuteczność dezynsekcji.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-auto pt-10 flex justify-center">
              <div className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm text-center max-w-md w-full">
                <h3 className="text-2xl font-bold text-zinc-900">
                  Potrzebujesz szybkiej interwencji?
                </h3>

                <a
                  href="tel:+48123456789"
                  className="mt-5 inline-flex items-center justify-center gap-3 rounded-xl border border-green-300 bg-white px-4 py-4 text-lg font-bold text-zinc-900 shadow-sm transition hover:border-green-500 mx-auto"
                >
                  <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    Lublin
                  </span>
                  <span>+48 123 456 789</span>
                </a>
              </div>
            </div>
          </div>

          {/* PRAWA STRONA */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-4 p-5 rounded-xl border border-zinc-200 bg-white shadow-sm"
              >
                <CheckCircle className="text-green-600 shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-zinc-900 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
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