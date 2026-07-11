import React from "react";
import { CheckCircle } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Rozpoznanie źródła problemu",
      desc: "Na początku przeprowadzamy dokładne oględziny, aby ustalić miejsca ukrywania się pluskiew oraz ocenić stopień ich rozprzestrzenienia w mieszkaniu lub budynku.",
    },
    {
      title: "2. Wybór najskuteczniejszej metody",
      desc: "Po analizie dobieramy technologię usuwania pluskiew odpowiednią do konkretnego przypadku. W zależności od sytuacji stosujemy oprysk ciśnieniowy lub zamgławianie ULV.",
    },
    {
      title: "3. Wykonanie profesjonalnego zabiegu",
      desc: "Przeprowadzamy dezynsekcję wszystkich miejsc, w których mogą przebywać owady, obejmując m.in. łóżka, materace, meble, listwy przypodłogowe oraz inne trudno dostępne przestrzenie.",
    },
    {
      title: "4. Zniszczenie wszystkich stadiów rozwoju",
      desc: "Naszym celem jest usunięcie zarówno dorosłych pluskiew, jak i ich młodych form oraz jaj, co pozwala skutecznie przerwać cykl rozwoju i ograniczyć ryzyko nawrotu infestacji.",
    },
    {
      title: "5. Zalecenia i kontrola efektów",
      desc: "Po zakończeniu usługi przekazujemy wskazówki dotyczące dalszego postępowania. W razie potrzeby wykonujemy również kontrolę skuteczności przeprowadzonego zabiegu.",
    },
  ];

  return (
    <section className="mt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak wygląda profesjonalne usuwanie pluskiew?
            </h2>

            <p className="mt-6 text-zinc-600 leading-relaxed text-base">
              Skuteczne pozbycie się pluskiew wymaga doświadczenia oraz odpowiednio zaplanowanych działań. Owady ukrywają się w miejscach, które często pozostają niewidoczne podczas zwykłych oględzin, dlatego kluczowe znaczenie ma dokładna inspekcja pomieszczeń.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Profesjonalne zabiegi pozwalają dotrzeć do miejsc, w których znajdują się zarówno dorosłe osobniki, jak i ich jaja oraz młode formy. Dzięki temu możliwe jest znacznie skuteczniejsze usunięcie problemu niż przy wykorzystaniu środków dostępnych w sprzedaży detalicznej.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Każde zlecenie realizujemy indywidualnie, dobierając metodę do wielkości infestacji oraz charakteru obiektu. Pozwala to zwiększyć skuteczność zabiegu i ograniczyć ryzyko ponownego pojawienia się owadów.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Jeśli problem dotyczy mieszkań lub domów w Leżajsku i okolicach, zapewniamy sprawną realizację usługi oraz fachowe wsparcie na każdym etapie dezynsekcji.
            </p>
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