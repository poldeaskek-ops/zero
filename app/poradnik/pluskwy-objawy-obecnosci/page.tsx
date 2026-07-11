import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function BedbugsSymptomsInfo() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          
          {/* LEWA STRONA - TEKST */}
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight text-zinc-900 lg:text-4xl">
              Pluskwy –{" "}
              <span className="text-blue-600">objawy obecności</span>
            </h2>

            <div className="mt-10 space-y-6 text-lg leading-relaxed text-zinc-600">
              <p>
                Obecność <strong>pluskiew w mieszkaniu</strong> można rozpoznać po kilku
                charakterystycznych objawach, które najczęściej pojawiają się stopniowo.
                Im szybciej zostaną zauważone, tym łatwiejsze jest zwalczenie problemu.
              </p>

              <p>
                Jednym z pierwszych sygnałów są <strong>swędzące ugryzienia</strong>,
                pojawiające się najczęściej po nocy. Zwykle występują w skupiskach lub
                liniach na odsłoniętych częściach ciała.
              </p>

              <p>
                Kolejnym objawem są <strong>ciemne kropki na pościeli i materacu</strong>,
                czyli odchody pluskiew, a także drobne <strong>plamki krwi</strong>
                powstałe po żerowaniu owadów.
              </p>

              <p>
                W bardziej zaawansowanej infestacji można zauważyć
                <strong> specyficzny, słodkawy zapach</strong> w pomieszczeniu oraz
                <strong> wylinki</strong> pozostawiane przez larwy.
              </p>

              <p>
                Pluskwy ukrywają się najczęściej w <strong>łóżkach, materacach,
                listwach przypodłogowych oraz meblach tapicerowanych</strong>,
                wychodząc głównie nocą w poszukiwaniu żywiciela.
              </p>
            </div>
          </div>

          {/* PRAWA STRONA - CTA */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl bg-zinc-50 p-8 shadow-xl ring-1 ring-zinc-200">
              <h3 className="text-2xl font-extrabold text-zinc-900">
                Szybka pomoc
              </h3>

              <div className="mt-6">
                <a
                  href="tel:+48690211377"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  <Phone size={22} />
                  690 211 377
                </a>
              </div>

              <div className="mt-8">
                <p className="mb-4 text-sm font-semibold text-zinc-700">
                  Obsługujemy:
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    ["Rzeszowie", "rzeszow"],
                    ["Stalowej Woli", "stalowa-wola"],
                    ["Sandomierzu", "sandomierz"],
                    ["Lublinie", "lublin"],
                    ["Kraśniku", "krasnik"],
                    ["Ostrowcu Świętokrzyskim", "ostrowiec-swietokrzyski"],
                    ["Biłgoraju", "bilgoraj"],
                    ["Tarnobrzegu", "tarnobrzeg"],
                    ["Leżajsku", "lezajsk"],
                    ["Nisku", "nisko"],
                  ].map(([label, slug]) => (
                    <Link
                      key={slug}
                      href={`/pluskwy/${slug}`}
                      className="rounded-lg border border-zinc-200 px-3 py-2 text-xs text-zinc-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}