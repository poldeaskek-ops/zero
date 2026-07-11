import React from "react";
import { CheckCircle } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Rozpoznanie źródła problemu",
      desc: "Na początku dokładnie sprawdzamy miejsca, w których mogą ukrywać się pluskwy. Oceniamy skalę infestacji oraz określamy obszary wymagające przeprowadzenia zabiegu.",
    },
    {
      title: "2. Wybór najskuteczniejszej technologii",
      desc: "Po wykonaniu oględzin dobieramy metodę najlepiej dopasowaną do konkretnej sytuacji. W zależności od potrzeb stosujemy oprysk ciśnieniowy lub zamgławianie ULV.",
    },
    {
      title: "3. Kompleksowy zabieg dezynsekcji",
      desc: "Preparaty aplikujemy we wszystkich miejscach, w których mogą przebywać pluskwy, między innymi w łóżkach, materacach, meblach tapicerowanych, szczelinach oraz przy listwach przypodłogowych.",
    },
    {
      title: "4. Usunięcie wszystkich stadiów rozwoju",
      desc: "Naszym celem jest likwidacja zarówno dorosłych pluskiew, jak i ich form rozwojowych. Dzięki temu ograniczamy możliwość ponownego rozmnożenia się owadów.",
    },
    {
      title: "5. Instrukcje po wykonanym zabiegu",
      desc: "Po zakończeniu dezynsekcji przekazujemy wskazówki dotyczące dalszego postępowania oraz, jeśli jest taka potrzeba, ustalamy termin kontroli skuteczności zabiegu.",
    },
  ];

  return (
    <section className="mt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak wygląda profesjonalne <strong>zwalczanie pluskiew?</strong>
            </h2>

            <p className="mt-6 text-zinc-600 leading-relaxed text-base">
              Skuteczna likwidacja pluskiew wymaga odpowiedniego przygotowania oraz doświadczenia. Owady ukrywają się w wielu trudno dostępnych miejscach, dlatego samodzielne działania często nie przynoszą oczekiwanych efektów i prowadzą jedynie do chwilowego ograniczenia problemu.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Profesjonalny zabieg obejmuje dokładne zabezpieczenie wszystkich miejsc, w których mogą znajdować się pluskwy. Dzięki zastosowaniu specjalistycznych preparatów możliwe jest dotarcie do kryjówek niewidocznych podczas codziennego użytkowania pomieszczeń.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Każde zlecenie wymaga indywidualnego podejścia. Dobór technologii zależy od stopnia infestacji, rodzaju obiektu oraz rozmieszczenia miejsc bytowania owadów, co pozwala osiągnąć wysoką skuteczność zabiegu.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Odpowiednio przeprowadzona dezynsekcja pomaga skutecznie wyeliminować problem oraz znacząco zmniejsza ryzyko ponownego pojawienia się pluskiew w przyszłości.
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