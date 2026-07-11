import React from "react";
import Image from "next/image";

export default function Whyus() {
  return (
    <section className="mt-10 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
             Dlaczego tak trudno <strong>całkowicie pozbyć się pluskiew?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p> Domowe sposoby zwalczania pluskiew oraz preparaty dostępne w sklepach bardzo często okazują się nieskuteczne. Co więcej, nieprawidłowe próby eliminacji mogą przynieść odwrotny efekt niż zamierzony.
Zamiast całkowicie usunąć problem, owady mogą zacząć przemieszczać się w inne części mieszkania lub jeszcze głębiej ukrywać się w trudno dostępnych miejscach, takich jak szczeliny mebli, ściany czy podłogi. To sprawia, że późniejsze profesjonalne zwalczanie staje się znacznie bardziej wymagające i czasochłonne.
</p>

              <p>
Zamiast całkowicie usunąć problem, owady mogą zacząć przemieszczać się w inne części mieszkania lub jeszcze głębiej ukrywać się w trudno dostępnych miejscach, takich jak szczeliny mebli, ściany czy podłogi. To sprawia, że późniejsze profesjonalne zwalczanie staje się znacznie bardziej wymagające i czasochłonne.
</p>

              <p>Domowe metody, takie jak ocet, soda oczyszczona, olejki eteryczne czy alkohol, nie pozwalają na skuteczne usunięcie całej populacji pluskiew. W najlepszym przypadku mogą chwilowo zmniejszyć ich aktywność lub zadziałać odstraszająco, ale nie eliminują źródła problemu.
</p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
             Po czym poznać,<strong>że w domu są pluskwy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
Obecność pluskiew w mieszkaniu najczęściej ujawnia się poprzez zmiany skórne pojawiające się po nocy. Ukąszenia zwykle występują na odkrytych częściach ciała, takich jak ręce, nogi, kark czy plecy, często w charakterystycznych skupiskach lub układach liniowych.
</p>

<p>
 Oprócz reakcji skórnych można zauważyć także inne oznaki ich bytowania. Są to między innymi drobne, ciemne plamki na pościeli lub materacu (będące odchodami), niewielkie ślady krwi oraz wylinki pozostawiane w miejscach, gdzie owady się ukrywają.
</p>

<p>
Pluskwy zasiedlają przede wszystkim trudno dostępne miejsca — szczeliny w łóżkach, materace, meble tapicerowane, listwy przypodłogowe czy przestrzenie w ścianach. W sprzyjających warunkach ich liczebność może szybko wzrastać, co sprawia, że samodzielne próby zwalczania często nie przynoszą trwałych efektów.
</p>
<p>
Dlatego w przypadku ich wykrycia kluczowe jest szybkie działanie i zastosowanie profesjonalnych metod dezynsekcji, które pozwalają dotrzeć do wszystkich stadiów rozwoju owadów i skutecznie ograniczyć problem.


</p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Usuwanie pluskiew Lublin"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Usuwanie pluskiew Lublin"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Usuwanie pluskiew Lublin"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}