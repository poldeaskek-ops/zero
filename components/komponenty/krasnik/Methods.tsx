import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda kompleksowa",
      desc: "Połączenie kilku technik zwalczania pluskiew, takich jak oprysk chemiczny, zamgławianie ULV oraz – w razie potrzeby – metody termiczne. Dzięki temu możliwe jest jednoczesne działanie na owady w różnych fazach rozwoju i w wielu miejscach ich ukrycia, co znacząco zwiększa skuteczność zabiegu na terenie Kraśnika i okolic.",
    },
    {
      title: "Zamgławianie ULV",
      desc: "Technologia ULV polega na wytworzeniu bardzo drobnej mgły biobójczej, która dociera do szczelin, przestrzeni za meblami oraz innych trudno dostępnych miejsc. Metoda ta jest szczególnie skuteczna w mieszkaniach i budynkach w Kraśniku, gdzie pluskwy ukrywają się w głębokich zakamarkach.",
    },
    {
      title: "Oprysk punktowy ciśnieniowy",
      desc: "Precyzyjna metoda aplikacji środka owadobójczego bezpośrednio w miejsca bytowania pluskiew. Stosowana w szczelinach, przy listwach przypodłogowych, w łóżkach i meblach tapicerowanych. Pozwala skutecznie ograniczyć populację owadów w lokalnych ogniskach infestacji.",
    },
  ];

  return (
<section className="mt-8 pb-20 bg-white lg:mt-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Metody zwalczania pluskiew w Kraśniku.
          </h2>

          <p className="mt-6 mb-10 text-lg leading-relaxed text-zinc-600">
            Dobór technologii zawsze zależy od skali problemu oraz rodzaju obiektu. W Kraśniku stosujemy indywidualne podejście do każdej infestacji, aby zapewnić maksymalną skuteczność i trwały efekt.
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
                Skuteczna dezynsekcja pluskiew.
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Profesjonalne usuwanie pluskiew w Kraśniku wymaga zastosowania odpowiednio dobranych metod, które pozwalają dotrzeć do wszystkich kryjówek owadów i skutecznie przerwać ich cykl rozwojowy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Skąd biorą się pluskwy w Kraśniku?
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Najczęściej są one przenoszone w bagażach, meblach lub odzieży. W budynkach wielorodzinnych mogą również migrować pomiędzy lokalami poprzez instalacje techniczne i szczeliny konstrukcyjne, co utrudnia ich całkowitą eliminację.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Indywidualny dobór metod
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Każda <strong>dezynsekcja pluskiew w Kraśniku</strong>{" "}
                poprzedzona jest dokładną analizą sytuacji. Na tej podstawie dobieramy odpowiednią technologię – ULV, oprysk ciśnieniowy lub rozwiązania łączone – aby uzyskać maksymalną skuteczność działania.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-sm font-medium leading-relaxed text-blue-700">
                Każdy przypadek infestacji wymaga indywidualnej oceny, ponieważ warunki w obiekcie mogą znacząco wpływać na skuteczność zabiegu. Nieprawidłowy dobór metody często prowadzi do przetrwania części populacji i ponownego pojawienia się problemu.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}