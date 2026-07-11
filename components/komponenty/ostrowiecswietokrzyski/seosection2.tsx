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
              Dlaczego tak trudno <strong>całkowicie pozbyć się pluskiew?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Domowe metody zwalczania pluskiew oraz ogólnodostępne preparaty często nie przynoszą trwałych efektów. Zamiast eliminacji problemu, owady mogą jedynie przenieść się w inne części mieszkania.
              </p>

              <p>
                Pluskwy bardzo szybko się rozprzestrzeniają i potrafią ukrywać się w trudno dostępnych miejscach, takich jak szczeliny mebli, materace, listwy przypodłogowe czy pęknięcia w ścianach. To znacząco utrudnia ich skuteczne usunięcie bez profesjonalnego sprzętu.
              </p>

              <p>
                Dodatkowym problemem jest odporność tych owadów na część popularnych środków. W efekcie domowe próby często tylko chwilowo ograniczają ich aktywność, nie likwidując źródła infestacji.
              </p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak rozpoznać, <strong>że w domu są pluskwy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Najczęstszym objawem są swędzące ukąszenia pojawiające się po nocy, zwykle na odsłoniętych częściach ciała, takich jak ręce, nogi czy kark.
              </p>

              <p>
                W mieszkaniu można również zauważyć drobne ciemne plamki na pościeli, ślady krwi lub wylinki pozostawiane przez owady w miejscach ich bytowania.
              </p>

              <p>
                Pluskwy ukrywają się głównie w łóżkach, materacach, tapicerowanych meblach oraz w szczelinach konstrukcyjnych. W blokach w Ostrowcu ich populacja może bardzo szybko się zwiększać, jeśli nie zostanie podjęta szybka interwencja.
              </p>

              <p>
                W przypadku podejrzenia obecności pluskiew kluczowe jest szybkie działanie i zastosowanie profesjonalnej dezynsekcji, która pozwala skutecznie wyeliminować owady na wszystkich etapach rozwoju.
              </p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
src="/images/pluskwy_rzeszów_2.png"
              alt="Pluskwy Ostrowiec Świętokrzyski"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Pluskwy Ostrowiec Świętokrzyski 1"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Pluskwy Ostrowiec Świętokrzyski 2"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}