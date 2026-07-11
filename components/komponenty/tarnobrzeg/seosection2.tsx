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
              Dlaczego domowe sposoby <strong>nie rozwiązują problemu pluskiew?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Wiele osób próbuje zwalczać pluskwy samodzielnie, korzystając z
                preparatów dostępnych w sklepach lub domowych metod. Niestety,
                takie działania bardzo rzadko pozwalają usunąć całą kolonię,
                ponieważ owady potrafią ukrywać się w miejscach trudno dostępnych
                dla zwykłych środków.
              </p>

              <p>
                Nieprawidłowo przeprowadzona dezynsekcja może sprawić, że
                pluskwy rozproszą się po kolejnych pomieszczeniach lub zaczną
                ukrywać się jeszcze głębiej w konstrukcji łóżek, mebli oraz
                szczelinach ścian. W efekcie późniejsze usunięcie infestacji
                staje się bardziej skomplikowane.
              </p>

              <p>
                Profesjonalne zwalczanie pluskiew opiera się na odpowiednio
                dobranych preparatach oraz doświadczeniu specjalistów. Dzięki
                temu możliwe jest dotarcie do miejsc bytowania owadów i
                ograniczenie ryzyka ich ponownego pojawienia się.
              </p>

            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak rozpoznać <strong>obecność pluskiew w mieszkaniu?</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Najczęściej pierwszym objawem są swędzące ukąszenia pojawiające
                się po nocy. Zmiany skórne zwykle występują na odsłoniętych
                częściach ciała i mogą układać się w charakterystyczne linie lub
                niewielkie skupiska.
              </p>

              <p>
                Warto zwrócić uwagę również na drobne ślady krwi na pościeli,
                ciemne punkty będące odchodami owadów oraz wylinki pozostawiane
                w pobliżu łóżek, materacy i mebli tapicerowanych.
              </p>

              <p>
                Pluskwy najczęściej ukrywają się w materacach, ramach łóżek,
                listwach przypodłogowych, szczelinach ścian oraz innych
                zaciemnionych miejscach. Z tego powodu ich wykrycie bywa
                utrudnione bez dokładnej inspekcji.
              </p>

              <p>
                Jeżeli zauważysz charakterystyczne oznaki obecności pluskiew,
                warto jak najszybciej podjąć działania. Szybka reakcja pozwala
                ograniczyć rozwój infestacji i zwiększa skuteczność
                profesjonalnej dezynsekcji.
              </p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Pluskwy Tarnobrzeg"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Usuwanie pluskiew Tarnobrzeg"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Odpluskwianie Tarnobrzeg"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}