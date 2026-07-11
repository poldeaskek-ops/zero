import React from "react";
import Image from "next/image";

export default function Whyus() {
  return (
    <section className="mt-10 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Dlaczego tak trudno <strong>skutecznie usunąć pluskwy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Samodzielne zwalczanie pluskiew bardzo często nie daje oczekiwanych rezultatów. Preparaty dostępne w sklepach zwykle działają powierzchniowo i nie docierają do wszystkich miejsc, w których ukrywają się owady.
              </p>

              <p>
                Nieprawidłowo wykonane opryski mogą dodatkowo pogorszyć sytuację. Zamiast wyeliminować problem, często powodują rozproszenie kolonii, przez co pluskwy przemieszczają się do innych pomieszczeń lub chowają się jeszcze głębiej.
              </p>

              <p>
                Popularne domowe sposoby, takie jak ocet, soda, alkohol czy olejki eteryczne, mogą jedynie chwilowo ograniczyć aktywność owadów. Nie usuwają jednak jaj ani całych kolonii, dlatego problem zwykle szybko powraca.
              </p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak rozpoznać,<strong> obecność pluskiew w domu?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Jednym z pierwszych sygnałów obecności pluskiew są swędzące ślady po ukąszeniach pojawiające się rano. Najczęściej występują na odsłoniętych częściach ciała, takich jak ręce, szyja, plecy czy nogi.
              </p>

              <p>
                W mieszkaniu można zauważyć również inne oznaki infestacji, między innymi małe ciemne plamki na materacu, pościeli lub ramach łóżka. Często widoczne są także drobne ślady krwi oraz pozostałości po linieniu owadów.
              </p>

              <p>
                Pluskwy najczęściej chowają się w materacach, tapicerowanych meblach, szczelinach łóżek, listwach przypodłogowych i trudno dostępnych zakamarkach pomieszczeń. Z tego powodu ich wykrycie na wczesnym etapie bywa trudne.
              </p>

              <p>
                Jeśli zauważysz takie objawy w Biłgoraju lub okolicy, szybka interwencja ma ogromne znaczenie. Profesjonalna dezynsekcja pozwala dotrzeć do wszystkich miejsc bytowania pluskiew i skutecznie przerwać ich cykl rozwojowy.
              </p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Pluskwy Biłgoraj"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Usuwanie pluskiew Biłgoraj"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Dezynsekcja pluskiew Biłgoraj"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}