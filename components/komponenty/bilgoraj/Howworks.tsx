import React from "react";
import { CheckCircle } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Ocena skali problemu i lokalizacja ognisk pluskiew",
      desc: "Każdą realizację rozpoczynamy od dokładnego sprawdzenia miejsc, w których mogą przebywać pluskwy. Analizujemy skalę infestacji oraz obszary najbardziej narażone na ich obecność.",
    },
    {
      title: "2. Wybór skutecznej metody dezynsekcji",
      desc: "Po przeprowadzeniu analizy dobieramy technikę usuwania pluskiew najlepiej dopasowaną do sytuacji — najczęściej wykorzystujemy oprysk specjalistyczny lub zamgławianie ULV.",
    },
    {
      title: "3. Profesjonalny zabieg usuwania pluskiew",
      desc: "Wykonujemy zabieg obejmujący wszystkie newralgiczne miejsca, w których mogą ukrywać się owady, między innymi łóżka, materace, meble tapicerowane oraz szczeliny konstrukcyjne.",
    },
    {
      title: "4. Usunięcie dorosłych osobników, jaj i larw",
      desc: "Działamy kompleksowo na każdym etapie rozwoju pluskiew. Eliminacja jaj oraz młodych form rozwojowych pozwala skutecznie zatrzymać dalsze namnażanie kolonii.",
    },
    {
      title: "5. Kontrola efektów i zalecenia po wykonaniu usługi",
      desc: "Po zakończeniu prac przekazujemy wskazówki dotyczące dalszego postępowania. W razie potrzeby wykonujemy również kontrolę, aby potwierdzić skuteczność zabiegu.",
    },
  ];

  return (
    <section className="mt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Usuwanie pluskiew – <strong>jak wygląda cały proces? </strong>
            </h2>

            <p className="mt-6 text-zinc-600 leading-relaxed text-base">
              Skuteczne usunięcie pluskiew wymaga doświadczenia, odpowiednich preparatów oraz precyzyjnej lokalizacji wszystkich miejsc ich ukrycia. Owady te potrafią bytować w trudno dostępnych przestrzeniach, przez co domowe metody zwykle okazują się niewystarczające.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Profesjonalna dezynsekcja umożliwia zwalczanie pluskiew na każdym etapie ich rozwoju — od jaj po dorosłe osobniki. To kluczowe, ponieważ pominięcie nawet części kolonii może prowadzić do szybkiego nawrotu problemu.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              W Biłgoraju oraz okolicach dobieramy metodę działania indywidualnie do skali infestacji i rodzaju obiektu. Dzięki temu możemy skutecznie dotrzeć do miejsc, które na pierwszy rzut oka pozostają niewidoczne.
            </p>

            <p className="mt-4 text-zinc-600 leading-relaxed text-base">
              Naszym celem jest całkowite przerwanie cyklu życia pluskiew oraz ograniczenie ryzyka ich ponownego pojawienia się w przyszłości.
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