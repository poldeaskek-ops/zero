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
             Dlaczego tak trudno <strong>całkowicie zwalczyć pluskwy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>Domowe sposoby zwalczania pluskiew oraz ogólnodostępne preparaty często nie przynoszą oczekiwanych efektów. Co więcej, nieumiejętne próby ich usunięcia mogą pogorszyć sytuację – owady zamiast zostać wyeliminowane, zaczynają przemieszczać się po mieszkaniu i kryć w jeszcze trudniej dostępnych miejscach, takich jak szczeliny w meblach, ścianach czy podłogach. W efekcie późniejsza interwencja specjalistyczna staje się bardziej złożona i czasochłonna.
</p>
              <p>Popularne metody domowe, w tym ocet, soda oczyszczona, olejki eteryczne czy alkohol, nie są w stanie skutecznie zlikwidować całej populacji pluskiew. Mogą jedynie czasowo ograniczyć ich aktywność lub działać odstraszająco, jednak nie usuwają źródła problemu.
</p>
              <p>
Dlatego w przypadku wykrycia pluskiew kluczowe jest szybkie podjęcie profesjonalnych działań. Specjalistyczne metody dezynsekcji, odpowiednio dobrane do skali problemu, pozwalają skutecznie dotrzeć do miejsc ich ukrycia i przerwać cykl rozwoju owadów, co daje realną szansę na całkowite ich usunięcie.
</p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
             Jakie są oznaki, <strong>że w domu są pluskwy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
Obecność pluskiew w mieszkaniu najczęściej daje o sobie znać poprzez zmiany skórne pojawiające się po nocy. Ukąszenia zwykle występują na odkrytych częściach ciała, takich jak ręce, nogi, kark czy plecy, i często układają się w charakterystyczne skupiska lub linie.
</p>

<p>
Poza reakcjami skórnymi można zauważyć również inne ślady ich obecności. Należą do nich drobne, ciemne kropki na pościeli lub materacu (będące odchodami owadów), niewielkie ślady krwi oraz wylinki pozostawiane w miejscach ich ukrycia.
</p>

<p>
Pluskwy najczęściej zasiedlają trudno dostępne przestrzenie – szczeliny w łóżkach i meblach tapicerowanych, materace, listwy przypodłogowe czy zakamarki ścian. W sprzyjających warunkach ich populacja może szybko się powiększać, co sprawia, że samodzielne działania rzadko przynoszą trwałe efekty.
</p>
<p>
Dlatego po ich wykryciu kluczowe jest szybkie podjęcie działań i zastosowanie profesjonalnych metod dezynsekcji, które pozwalają dotrzeć do wszystkich stadiów rozwoju owadów i skutecznie wyeliminować problem.


</p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Pluskwy Rzeszów"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Pluskwy Rzeszów 1"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Pluskwy Rzeszów 2"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}