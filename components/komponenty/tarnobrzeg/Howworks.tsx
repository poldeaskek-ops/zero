import React from "react";
import { ShieldCheck } from "lucide-react";

export default function MethodsTarnobrzeg() {
  const methods = [
    {
      title: "Metoda łączona (kompleksowa dezynsekcja)",
      desc: "To połączenie kilku technik zwalczania, takich jak oprysk chemiczny, zamgławianie ULV oraz – w zależności od warunków – metody wspomagające. Dzięki temu możliwe jest działanie na wielu poziomach jednocześnie: eliminacja dorosłych osobników, ograniczenie aktywności w ukrytych strefach oraz dotarcie do miejsc trudno dostępnych. Takie podejście zwiększa skuteczność zabiegu w mieszkaniach i budynkach w Tarnobrzegu.",
    },
    {
      title: "Zamgławianie ULV",
      desc: "Technologia ULV polega na wytworzeniu bardzo drobnej mgły, która rozprzestrzenia się w całym pomieszczeniu. Preparat dociera do szczelin, przestrzeni za meblami, materacy i innych miejsc, gdzie pluskwy najczęściej się ukrywają. Metoda ta jest szczególnie skuteczna w trudno dostępnych lokalizacjach.",
    },
    {
      title: "Oprysk ciśnieniowy",
      desc: "Precyzyjna metoda punktowego zwalczania polegająca na bezpośrednim nanoszeniu preparatu w miejsca bytowania pluskiew. Wykorzystywana jest do zabezpieczenia listew przypodłogowych, szczelin w ścianach, mebli tapicerowanych oraz innych kryjówek owadów w lokalach mieszkalnych i użytkowych.",
    },
  ];

  return (
    <section className="mt-8 pb-20 bg-white lg:mt-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Metody zwalczania pluskiew Tarnobrzeg
          </h2>

          <p className="mt-6 mb-10 text-lg leading-relaxed text-zinc-600">
            Dobór technologii dezynsekcji zawsze zależy od skali problemu oraz warunków panujących w obiekcie. W Tarnobrzegu najczęściej spotykamy infestacje w budynkach wielorodzinnych, gdzie kluczowe jest szybkie i precyzyjne działanie.
          </p>
        </div>

        {/* CONTENT */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">

          {/* LEWA - KARTY */}
          <div className="grid gap-5">
            {methods.map((method, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex gap-4">
                  <div className="mt-1">
                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-zinc-900 transition group-hover:text-blue-600">
                      {method.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {method.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PRAWA - TEKST SEO */}
          <div className="space-y-6">

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Skuteczne zwalczanie pluskiew Tarnobrzeg
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Profesjonalna dezynsekcja wymaga zastosowania metod, które działają na wszystkie stadia rozwoju pluskiew. Dzięki temu możliwe jest przerwanie ich cyklu biologicznego i ograniczenie ryzyka ponownego pojawienia się infestacji.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Skąd biorą się nawroty problemu?
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                W Tarnobrzegu, podobnie jak w innych miastach, pluskwy mogą przemieszczać się pomiędzy mieszkaniami poprzez instalacje, szczeliny konstrukcyjne oraz piony wentylacyjne. Dlatego częściowe działania często nie rozwiązują problemu na stałe.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Indywidualny dobór metody
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Każda dezynsekcja pluskiew w Tarnobrzegu poprzedzona jest analizą miejsca oraz stopnia infestacji. Na tej podstawie dobieramy odpowiednie technologie – ULV, oprysk ciśnieniowy lub metody mieszane – aby zapewnić maksymalną skuteczność działania.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-sm font-medium leading-relaxed text-blue-700">
                Kluczowe znaczenie ma precyzyjna diagnostyka i właściwy dobór metody. Nieprawidłowo przeprowadzony zabieg może jedynie ograniczyć problem, zamiast go całkowicie wyeliminować, dlatego tak ważne jest kompleksowe podejście.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}