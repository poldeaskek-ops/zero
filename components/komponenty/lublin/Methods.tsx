import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Dezynsekcja metodą ULV",
      desc: "Metoda polegająca na rozprowadzeniu preparatu w postaci bardzo drobnej mgły, która dociera do trudno dostępnych miejsc i skutecznie eliminuje pluskwy ukrywające się w szczelinach oraz zakamarkach.",
    },
    {
      title: "Kombinowana metoda zwalczania szkodników",
      desc: "Metoda łączona polega na zastosowaniu kilku uzupełniających się technik: oprysku chemicznego, zamgławiania ULV oraz – w zależności od skali infestacji – metod termicznych. Dzięki temu działamy wielopoziomowo i w różnych strefach bytowania szkodników. Oprysk usuwa dorosłe osobniki i miejsca ich aktywności, ULV dociera do trudno dostępnych szczelin, a wysoka temperatura pozwala eliminować również formy ukryte, w tym jaja. Takie połączenie znacząco zwiększa skuteczność zabiegu i ogranicza ryzyko nawrotu problemu.",
    },
    {
      title: "Dezynsekcja metodą oprysku ciśnieniowego",
      desc: "Podstawowa metoda dezynsekcji polegająca na precyzyjnym nanoszeniu środka biobójczego bezpośrednio w miejscach bytowania i ukrycia pluskiew. Zabieg realizowany jest przy użyciu specjalistycznego sprzętu, co pozwala skutecznie dotrzeć do szczelin, pęknięć, listew przypodłogowych, mebli oraz innych trudno dostępnych przestrzeni.",
    },
  ];

  return (
<section className="mt-4 pb-20 bg-white lg:mt-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Skuteczne metody zwalczania pluskiew ⭐
          </h2>

 <p className="mt-6 mb-10 text-lg leading-relaxed text-zinc-600">
 Wybór metody zwalczania zawsze dopasowujemy do stopnia infestacji, rodzaju obiektu oraz warunków panujących na miejscu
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
Skuteczne zwalczanie pluskiew          </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
               Skuteczna dezynsekcja pluskiew opiera się na sprawdzonych metodach, które umożliwiają eliminację owadów na wszystkich etapach rozwoju – od jaj, przez nimfy, aż po osobniki dorosłe.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Skąd biorą się nawroty pluskiew?
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">W budynkach wielorodzinnych pluskwy mogą łatwo przemieszczać się między lokalami, wykorzystując szczeliny w ścianach, instalacje elektryczne czy piony wentylacyjne. Dlatego niepełna lub nieprawidłowo przeprowadzona dezynsekcja często prowadzi do szybkiego nawrotu infestacji.W budynkach wielorodzinnych pluskwy mogą łatwo przemieszczać się pomiędzy mieszkaniami, wykorzystując szczeliny w ścianach, instalacje elektryczne czy piony wentylacyjne. Z tego powodu niepełna lub nieprawidłowo przeprowadzona dezynsekcja często skutkuje szybkim nawrotem problemu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dobór odpowiedniej technologii zwalczania
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Każda <strong>dezynsekcja pluskiew.</strong>{" "}
                jest dokładną oceną stopnia infestacji oraz warunków panujących w obiekcie. Na tej podstawie dobieramy odpowiednią technologię działania – oprysk ciśnieniowy, zamgławianie ULV lub metody termiczne – tak, aby zapewnić maksymalną skuteczność i długotrwały efekt.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-sm font-medium leading-relaxed text-blue-700">
           Każdy przypadek wymaga indywidualnej analizy, ponieważ warunki panujące w obiekcie mogą znacząco wpływać na skuteczność działań. Dobór niewłaściwej metody lub technologii często prowadzi jedynie do częściowej eliminacji problemu, co sprzyja jego nawrotom. Dlatego kluczowe jest precyzyjne działanie oraz kompleksowe podejście do całego procesu zwalczania.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}