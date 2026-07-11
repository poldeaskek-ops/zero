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
              Dlaczego w <strong>Sandomierzu tak trudno pozbyć się pluskiew?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Pluskwy to jedne z najbardziej uporczywych szkodników domowych. W warunkach takich jak mieszkania w Sandomierzu potrafią bardzo szybko się rozprzestrzeniać, szczególnie w budynkach wielorodzinnych, gdzie łatwo przenoszą się między lokalami.
              </p>

              <p>
                Stosowanie domowych metod zwykle daje tylko chwilowy efekt. Owady te potrafią ukrywać się w mikroszczelinach mebli, pod panelami, za listwami przypodłogowymi czy w materacach, co sprawia, że trudno je dosięgnąć bez specjalistycznego sprzętu.
              </p>

              <p>
                Dodatkowym problemem jest ich odporność na wiele popularnych preparatów dostępnych w sklepach. Nawet jeśli część populacji zostanie osłabiona, reszta często przetrwa i odbudowuje kolonię w krótkim czasie.
              </p>

            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak rozpoznać <strong>obecność pluskiew?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Pierwszym sygnałem mogą być swędzące ugryzienia pojawiające się rano, najczęściej na rękach, nogach lub szyi. Często występują w liniach lub grupach, co jest charakterystyczne dla pluskiew.
              </p>

              <p>
                W mieszkaniu można też zauważyć drobne czarne kropki na pościeli lub materacu, które są śladami ich obecności, a także niewielkie plamki krwi po nocnym żerowaniu.
              </p>

              <p>
                Owady te chowają się głównie w trudno dostępnych miejscach – szczelinach łóżek, tapicerowanych meblach, ramach materacy czy przy listwach przypodłogowych. Ich wykrycie na wczesnym etapie jest kluczowe.
              </p>

              <p>
                W przypadku podejrzenia infestacji warto jak najszybciej podjąć działania, ponieważ pluskwy rozmnażają się bardzo szybko i z czasem problem staje się znacznie trudniejszy do opanowania.
              </p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_sandomierz.png"
              alt="Zwalczanie pluskiew Sandomierz"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Pluskwy Sandomierz – inspekcja"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Dezynsekcja pluskiew Sandomierz"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}