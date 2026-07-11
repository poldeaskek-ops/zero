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
              Dlaczego <strong>domowe metody na pluskwy</strong> często zawodzą?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Samodzielne próby usunięcia pluskiew bardzo często nie przynoszą trwałych efektów.
                Wynika to z faktu, że owady te potrafią ukrywać się w trudno dostępnych miejscach,
                a wiele ogólnodostępnych środków działa jedynie powierzchniowo. W efekcie problem
                może chwilowo się zmniejszyć, ale po krótkim czasie wraca.
              </p>

              <p>
                Dodatkowym problemem jest brak skuteczności w eliminacji jaj pluskiew, które są
                odporne na większość domowych preparatów. Niewłaściwe działania mogą również
                spowodować rozprzestrzenienie się insektów na inne pomieszczenia, co znacząco
                utrudnia późniejsze zwalczanie.
              </p>
                <p>
                Dlatego w przypadku podejrzenia infestacji najlepiej skontaktować się z profesjonalną firmą DDD, która przeprowadzi dokładną inspekcję i dobierze skuteczną metodę zwalczania.
              </p>
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Najczęstsze <strong>oznaki obecności pluskiew w mieszkaniu</strong>
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">

              <p>
                Pierwszym sygnałem mogą być swędzące ukąszenia pojawiające się po nocy,
                najczęściej na odsłoniętych częściach ciała. Zwykle występują w skupiskach
                lub układają się w charakterystyczne linie.
              </p>

              <p>
                Innym objawem są drobne ciemne plamki na pościeli i materacu, czyli ślady
                ich odchodów, a także niewielkie plamy krwi oraz wylinki pozostawiane podczas
                rozwoju owadów.
              </p>

              <p>
                Pluskwy najczęściej bytują w szczelinach łóżek, materacach, ramach mebli
                oraz w okolicach listew przypodłogowych, co sprawia, że ich wykrycie bywa trudne.
              </p>

              <p>
                W przypadku potwierdzenia obecności szkodników zaleca się szybkie wdrożenie
                profesjonalnej dezynsekcji, która pozwala skutecznie przerwać cykl rozwoju
                i wyeliminować całą populację. 
              </p>

            </div>
          </div>

        </div>

        {/* ZDJĘCIA POD SPODEM */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów.png"
              alt="Usuwanie pluskiew Stalowa Wola"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_12.png"
              alt="Usuwanie pluskiew Stalowa Wola"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/pluskwy_rzeszów_2.png"
              alt="Zwalczanie pluskiew Stalowa Wola"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}