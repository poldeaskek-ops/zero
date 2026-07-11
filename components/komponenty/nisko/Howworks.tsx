import React from "react";
import { CheckCircle, Phone } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Szczegółowa analiza problemu i miejsca występowania",
      desc: "Każde zlecenie rozpoczynamy od szczegółowej oceny skali infestacji pluskiew. Dokładnie identyfikujemy miejsca ich występowania.",
    },
    {
      title: "2. Dobór odpowiedniej metody zwalczania szkodników",
      desc: "Na podstawie przeprowadzonej inspekcji dobieramy odpowiednią metodę zwalczania, taką jak oprysk chemiczny lub zamgławianie ULV, dostosowaną do skali problemu oraz warunków panujących w obiekcie.",
    },
    {
      title: "3. Specjalistyczne zwalczanie pluskiew",
      desc: "Przeprowadzamy zabieg obejmujący wszystkie potencjalne miejsca bytowania pluskiew, takie jak materace, ramy łóżek, meble tapicerowane, listwy przypodłogowe oraz szczeliny w ścianach.",
    },
    {
      title: "4. Pełna eliminacja kolonii i wszystkich stadiów rozwoju",
      desc: "Eliminujemy nie tylko dorosłe osobniki, ale również jaja i formy rozwojowe, co pozwala skutecznie przerwać cykl życia pluskiew.",
    },
    {
      title: "5. Weryfikacja skuteczności i zalecenia po zabiegu",
      desc: "Po zakończeniu prac przekazujemy szczegółowe zalecenia dotyczące dalszego postępowania, a w razie potrzeby przeprowadzamy również kontrolę dezynsekcji.",
    },
  ];

  return (
    <section className="mt-16 pb-1">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          {/* LEWA STRONA */}
          <div className="flex h-full flex-col justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
                Zwalczanie pluskiew w praktyce –
                <strong> etapy działania.</strong>
              </h2>

              <p className="mt-6 text-zinc-600 leading-relaxed text-base">
                Skuteczne pozbycie się pluskiew wymaga nie tylko zastosowania
                odpowiednich środków, ale przede wszystkim doświadczenia oraz
                dokładnego zlokalizowania miejsc ich występowania. Pasożyty te
                potrafią ukrywać się w trudno dostępnych przestrzeniach,
                takich jak szczeliny mebli, materace, listwy przypodłogowe czy
                przestrzenie za tapetami, co sprawia, że samodzielne działania
                często nie przynoszą efektu.
              </p>

              <p className="mt-4 text-zinc-600 leading-relaxed text-base">
                W przeciwieństwie do domowych metod, profesjonalna{" "}
                <strong>dezynsekcja pluskiew w Nisku</strong> umożliwia
                eliminację pluskiew na każdym etapie ich rozwoju – od jaj,
                przez nimfy, aż po dorosłe osobniki. Ma to kluczowe znaczenie,
                ponieważ wiele ogólnodostępnych preparatów nie działa na jaja,
                co sprzyja szybkiemu powrotowi problemu.
              </p>

              <p className="mt-4 text-zinc-600 leading-relaxed text-base">
                Specjaliści dobierają techniki zwalczania odpowiednio do stopnia
                infestacji oraz warunków panujących w pomieszczeniu, co pozwala
                dotrzeć do wszystkich miejsc, w których mogą ukrywać się owady.
              </p>
            </div>

 {/* CTA */}
<div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm text-center flex flex-col items-center">

  <h3 className="mt-2 text-2xl font-bold text-zinc-900">
    Umów szybką interwencję
  </h3>

  <a
    href="tel:+48123456789"
    className="mt-5 inline-flex items-center justify-center gap-3 rounded-xl border border-green-300 bg-white px-4 py-4 text-lg font-bold text-zinc-900 shadow-sm transition hover:border-green-500"
  >
    <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
      Nisko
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
                <CheckCircle className="text-green-600 shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-zinc-900 leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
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