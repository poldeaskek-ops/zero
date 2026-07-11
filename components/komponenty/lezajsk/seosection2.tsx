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
              Dlaczego <strong>usunięcie pluskiew bywa tak trudne?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Pluskwy należą do owadów, które doskonale ukrywają się w niewielkich szczelinach i zakamarkach. Z tego powodu środki dostępne w sklepach bardzo często nie docierają do wszystkich miejsc ich bytowania, a problem szybko powraca.
              </p>

              <p>
                Nieprawidłowo wykonane opryski mogą dodatkowo spowodować rozproszenie owadów po kolejnych pomieszczeniach. Zamiast ograniczyć infestację, często prowadzą do jej rozszerzenia, co później wymaga bardziej zaawansowanych działań.
              </p>

              <p>
                Popularne domowe sposoby, takie jak ocet, soda oczyszczona, olejki eteryczne czy alkohol, nie eliminują całej populacji pluskiew. Mogą jedynie chwilowo ograniczyć ich aktywność, jednak nie rozwiązują problemu u jego źródła.
              </p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak rozpoznać, <strong>że w mieszkaniu są pluskwy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Najczęściej pierwszym sygnałem są swędzące ślady po ukąszeniach pojawiające się po przebudzeniu. Zwykle występują one na odsłoniętych częściach ciała i często tworzą charakterystyczne skupiska lub linie.
              </p>

              <p>
                O obecności pluskiew mogą świadczyć również niewielkie plamy krwi na pościeli, ciemne ślady będące odchodami owadów oraz pozostawione wylinki znajdujące się w pobliżu łóżka lub materaca.
              </p>

              <p>
                Pluskwy najczęściej ukrywają się w materacach, ramach łóżek, meblach tapicerowanych, listwach przypodłogowych oraz innych trudno dostępnych miejscach. Ich liczba może szybko wzrosnąć, dlatego zwlekanie z reakcją utrudnia późniejsze usunięcie problemu.
              </p>


            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Pluskwy Leżajsk"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Usuwanie pluskiew Leżajsk"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Dezynsekcja pluskiew Leżajsk"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}