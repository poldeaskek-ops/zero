import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda łączona – Leżajsk",
      desc: "Połączenie kilku technik zwalczania, takich jak oprysk, zamgławianie ULV oraz w razie potrzeby wysoka temperatura. Rozwiązanie stosowane przy bardziej zaawansowanych infestacjach.",
    },
    {
      title: "Metoda termiczna – Leżajsk",
      desc: "Wykorzystuje wysoką temperaturę do eliminacji pluskiew i ich jaj bez konieczności stosowania środków chemicznych.",
    },
    {
      title: "Zamgławianie ULV – Leżajsk",
      desc: "Preparat w postaci drobnej mgły dociera do trudno dostępnych miejsc, w których najczęściej ukrywają się pluskwy.",
    },
    {
      title: "Oprysk ciśnieniowy – Leżajsk",
      desc: "Skuteczna metoda aplikacji preparatu w miejscach bytowania owadów, wykorzystywana zarówno przy mniejszych, jak i większych ogniskach.",
    },
  ];

  return (
    <section className="mt-24 pb-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Sposoby usuwania pluskiew w Leżajsku
          </h2>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Nie istnieje jedna metoda odpowiednia dla każdego przypadku. Wybór technologii zależy od stopnia infestacji, rodzaju pomieszczeń oraz miejsc, w których ukrywają się owady.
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
                Jak skutecznie pozbyć się pluskiew?
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Efektywna dezynsekcja opiera się na właściwym rozpoznaniu problemu oraz zastosowaniu metody, która pozwala dotrzeć do wszystkich miejsc ukrywania się owadów i wyeliminować je na każdym etapie rozwoju.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Co powoduje nawroty infestacji?
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Pluskwy potrafią przemieszczać się pomiędzy pomieszczeniami i mieszkaniami, dlatego niekompletnie wykonany zabieg lub pominięcie części kryjówek często prowadzi do ponownego pojawienia się problemu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Indywidualny dobór metody
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Każda realizacja w Leżajsku poprzedzona jest oceną sytuacji. Dopiero na tej podstawie wybierana jest odpowiednia technologia – oprysk, zamgławianie ULV, metoda termiczna lub ich połączenie.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-6">
              <p className="text-sm text-blue-700 font-medium leading-relaxed">
                Odpowiednio dobrana metoda oraz dokładne wykonanie zabiegu znacząco zwiększają skuteczność dezynsekcji i ograniczają ryzyko ponownego wystąpienia pluskiew.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}