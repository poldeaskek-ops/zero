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
             Dlaczego pluskwy tak trudno <strong>całkowicie wytępić? </strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p> Stosowanie domowych metod zwalczania pluskiew oraz ogólnodostępnych preparatów z marketów często nie przynosi oczekiwanych rezultatów, a w niektórych przypadkach może nawet utrudnić dalsze działania. Niewłaściwie przeprowadzone próby eliminacji szkodników mogą spowodować ich przemieszczanie się do innych pomieszczeń lub głębsze ukrywanie się w szczelinach mebli i ścian, co znacząco komplikuje późniejsze zwalczanie.
</p>

              <p>
Dodatkowym problemem jest fakt, że większość takich metod nie działa na jaja pluskiew, przez co nawet jeśli dorosłe osobniki zostaną częściowo usunięte, problem szybko powraca.
</p>

              <p>Popularne środki stosowane w domu, takie jak ocet, soda oczyszczona, olejki eteryczne czy alkohol, nie są w stanie skutecznie wyeliminować całej populacji pluskiew. Mogą jedynie czasowo ograniczyć ich aktywność lub je odstraszyć, jednak nie likwidują źródła infestacji. Podobnie preparaty dostępne w sklepach, stosowane bez odpowiedniej wiedzy, często działają jedynie powierzchniowo i nie docierają do miejsc, w których pluskwy najczęściej się ukrywają.
</p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
             Pluskwy w domu – <strong>jakie dają objawy?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
Pierwszym sygnałem obecności pluskiew w mieszkaniu najczęściej są swędzące zmiany skórne pojawiające się po nocy. Ukąszenia lokalizują się zwykle na odkrytych partiach ciała, takich jak ręce, nogi, kark czy plecy, i często występują w skupiskach lub tworzą liniowe układy.
</p>

<p>
 Na obecność pasożytów mogą wskazywać również drobne, ciemne kropki widoczne na pościeli lub materacu, będące ich odchodami, a także niewielkie ślady krwi oraz wylinki pozostawiane w miejscach bytowania.
</p>

<p>
Pluskwy najczęściej ukrywają się w trudno dostępnych przestrzeniach – w materacach, stelażach łóżek, meblach tapicerowanych, szczelinach ścian oraz przy listwach przypodłogowych. Ich populacja może rozwijać się bardzo szybko, co sprawia, że samodzielne działania często okazują się niewystarczające.
</p>

<p>
W takiej sytuacji istotne jest szybkie podjęcie działań i zastosowanie profesjonalnych metod zwalczania, które pozwalają usunąć owady na wszystkich etapach rozwoju.
</p>
            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Pluskwy Nisko"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Pluskwy Nisko"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Pluskwy Nisko "
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}