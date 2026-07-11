import React from "react";
import { CheckCircle, Phone } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Szczegółowa analiza problemu i miejsca występowania",
      desc: "Każde zlecenie rozpoczynamy od szczegółowej oceny skali infestacji pluskiew. Dokładnie identyfikujemy miejsca ich występowania, stopień rozprzestrzenienia oraz warunki sprzyjające ich bytowaniu.",
    },
    {
      title: "2. Dobór odpowiedniej metody zwalczania szkodników",
      desc: "Na podstawie przeprowadzonej inspekcji dobieramy odpowiednią metodę zwalczania, taką jak oprysk chemiczny lub zamgławianie ULV, dostosowaną do skali problemu oraz warunków panujących w obiekcie.",
    },
    {
      title: "3. Specjalistyczne zwalczanie pluskiew",
      desc: "Przeprowadzamy zabieg obejmujący wszystkie potencjalne miejsca bytowania pluskiew, takie jak materace, ramy łóżek, meble tapicerowane, listwy przypodłogowe oraz szczeliny w ścianach..",
    },
    {
      title: "4. Pełna eliminacja kolonii i wszystkich stadiów rozwoju",
      desc: "Eliminujemy nie tylko dorosłe osobniki, ale również jaja i formy rozwojowe, co pozwala skutecznie przerwać cykl życia pluskiew i ograniczyć ryzyko ponownego pojawienia się problemu..",
    },
    {
      title: "5. Weryfikacja skuteczności i zalecenia po zabiegu",
      desc: "Po zakończeniu prac przekazujemy szczegółowe zalecenia dotyczące dalszego postępowania, a w razie potrzeby przeprowadzamy również kontrolę skuteczności wykonanej dezynsekcji.",
    },
  ];

  return (
    <section className="mt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div className="flex flex-col justify-between h-full">

            <div>
              <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
                Zwalczanie pluskiew – <strong>jak przebiega cały proces? </strong>
              </h2>

              <p className="mt-6 text-zinc-600 leading-relaxed text-base">
                Skuteczne zwalczenie pluskiew wymaga nie tylko odpowiednich preparatów, ale przede wszystkim wiedzy i dokładnego zlokalizowania wszystkich miejsc ich bytowania. Owady te potrafią ukrywać się w bardzo trudno dostępnych przestrzeniach, takich jak szczeliny mebli, materace, listwy przypodłogowe czy przestrzenie za tapetami, co sprawia, że ich samodzielne usunięcie jest zwykle mało efektywne.
              </p>

              <p className="mt-4 text-zinc-600 leading-relaxed text-base">
                Profesjonalna dezynsekcja pozwala działać na wszystkich etapach rozwoju pluskiew — od jaj, przez nimfy, aż po dorosłe osobniki. Jest to szczególnie istotne, ponieważ wiele preparatów dostępnych w sprzedaży nie eliminuje jaj, co prowadzi do ponownego pojawienia się problemu po krótkim czasie.
              </p>

              <p className="mt-4 text-zinc-600 leading-relaxed text-base">
Dobór metody zwalczania uzależniony jest od stopnia zaawansowania infestacji oraz warunków panujących w danym pomieszczeniu. Pozwala to skutecznie dotrzeć do miejsc, w których owady realnie się ukrywają, również tych trudno dostępnych i niewidocznych na pierwszy rzut oka.              </p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex justify-center">
              <div className="w-full max-w-md rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm text-center">

                <h3 className="text-2xl font-bold text-zinc-900">
                  Potrzebujesz szybkiej interwencji?
                </h3>

                <a
                  href="tel:+48123456789"
                  className="mt-5 inline-flex items-center justify-center gap-3 rounded-xl border border-green-300 bg-white px-4 py-4 text-lg font-bold text-zinc-900 shadow-sm transition hover:border-green-500"
                >
                  <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    Ostrowiec Świętokrzyski
                  </span>

                  <Phone size={20} className="text-green-600" />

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