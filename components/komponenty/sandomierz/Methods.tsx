import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda łączona – Sandomierz",
      desc: "Połączenie oprysku, zamgławiania ULV oraz innych technik dobieranych do skali problemu. Rozwiązanie stosowane przy większych infestacjach.",
    },
    {
      title: "Likwidacja metodą termiczną – Sandomierz",
      desc: "Zastosowanie wysokiej temperatury pozwala skutecznie usunąć pluskwy oraz ich jaja bez użycia środków chemicznych.",
    },
    {
      title: "Zamgławianie ULV – Sandomierz",
      desc: "Technologia wykorzystująca drobną mgłę, która dociera do szczelin, mebli i innych trudno dostępnych miejsc bytowania owadów.",
    },
    {
      title: "Oprysk profesjonalny – Sandomierz",
      desc: "Sprawdzona metoda polegająca na aplikacji preparatu w miejscach, gdzie najczęściej ukrywają się pluskwy.",
    },
  ];

  return (
    <section className="mt-24 pb-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Skuteczne metody usuwania pluskiew w Sandomierzu
          </h2>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Sposób przeprowadzenia zabiegu dobieramy indywidualnie do stopnia
            infestacji oraz rodzaju obiektu. Dzięki temu możliwe jest osiągnięcie
            wysokiej skuteczności przy zachowaniu bezpieczeństwa domowników.
          </p>
        </div>

        {/* CONTENT */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">

          {/* LEWA - KARTY */}
          <div className="grid gap-5">
            {methods.map((method, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex gap-4">
                  <div className="mt-1">
                    <ShieldCheck className="text-blue-600 w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-zinc-900 group-hover:text-blue-600 transition">
                      {method.title}
                    </h3>

                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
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
                Skuteczna dezynsekcja pluskiew
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Profesjonalne usuwanie pluskiew opiera się na właściwej diagnozie
                oraz zastosowaniu metod, które pozwalają dotrzeć do wszystkich
                miejsc ukrywania się owadów i przerwać ich cykl rozwojowy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Co powoduje nawroty infestacji?
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Pluskwy mogą przemieszczać się pomiędzy mieszkaniami, a także
                przetrwać w trudno dostępnych kryjówkach. Niekompletnie wykonany
                zabieg często prowadzi do ponownego pojawienia się problemu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Indywidualny dobór metody
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Każdy przypadek analizujemy osobno, wybierając technologię
                najlepiej dopasowaną do warunków panujących w obiekcie.
                W zależności od sytuacji stosujemy oprysk, zamgławianie ULV,
                metodę termiczną lub ich połączenie.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-6">
              <p className="text-sm text-blue-700 font-medium leading-relaxed">
                Odpowiednio dobrana metoda oraz staranne wykonanie zabiegu mają
                kluczowe znaczenie dla trwałego usunięcia pluskiew i ograniczenia
                ryzyka ich ponownego wystąpienia.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}