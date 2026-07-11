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
             Dlaczego pozbycie się <strong>pluskiew</strong> jest tak trudne?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p> Domowe sposoby zwalczania pluskiew oraz ogólnodostępne preparaty często nie przynoszą oczekiwanych rezultatów. Co więcej, niewłaściwe próby ich usuwania mogą pogorszyć sytuację – owady zamiast zniknąć, przemieszczają się w inne części mieszkania lub jeszcze głębiej ukrywają się w trudno dostępnych miejscach, takich jak szczeliny mebli, ściany czy podłogi. W efekcie późniejsza profesjonalna dezynsekcja staje się bardziej złożona i czasochłonna.
</p>
              <p>Metody domowe, takie jak ocet, soda oczyszczona, olejki eteryczne czy alkohol, nie są w stanie skutecznie wyeliminować całej populacji pluskiew. Mogą jedynie czasowo ograniczyć ich aktywność lub działać odstraszająco, jednak nie usuwają źródła problemu ani nie przerywają cyklu rozwojowego owadów.</p>
              <p>W przypadku podejrzenia obecności pluskiew najrozsądniejszym rozwiązaniem jest kontakt z profesjonalną firmą DDD, która przeprowadzi szczegółową inspekcję i dobierze odpowiednio skuteczną metodę eliminacji problemu.</p>
              
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
             Po czym stwierdzić, <strong>że w mieszkaniu są pluskwy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
Obecność pluskiew w mieszkaniu najczęściej daje o sobie znać poprzez zmiany skórne pojawiające się po nocy. Ukąszenia zazwyczaj widoczne są na odsłoniętych partiach ciała, takich jak ręce, nogi, kark czy plecy. Często układają się one w charakterystyczne linie lub skupiska.
</p>

<p>
Poza objawami na skórze można również zauważyć ślady ich bytowania. Należą do nich m.in. drobne, ciemne kropki na pościeli lub materacu (będące odchodami owadów), niewielkie ślady krwi oraz wylinki pozostawiane w miejscach ich ukrywania się.</p>

<p>
Pluskwy najczęściej gnieżdżą się w trudno dostępnych przestrzeniach – w szczelinach łóżek, materacach, meblach tapicerowanych, listwach przypodłogowych oraz w zakamarkach ścian. W sprzyjających warunkach ich populacja może szybko się powiększać, co sprawia, że samodzielne działania często okazują się niewystarczające do trwałego rozwiązania problemu.</p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Usuwanie pluskiew Kraśnik"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Pluskwy Kraśnik 1"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Pluskwy Kraśnik 2"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}