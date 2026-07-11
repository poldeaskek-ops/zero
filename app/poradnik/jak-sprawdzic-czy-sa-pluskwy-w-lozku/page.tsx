import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function BedbugsInBedInfo() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          
          {/* LEWA STRONA - TEKST */}
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight text-zinc-900 lg:text-4xl">
              Jak sprawdzić czy są{" "}
              <span className="text-blue-600">pluskwy w łóżku?</span>
            </h2>

            <div className="mt-10 space-y-6 text-lg leading-relaxed text-zinc-600">
              <p>
                Sprawdzenie obecności <strong>pluskiew w łóżku</strong> warto rozpocząć od dokładnej inspekcji materaca oraz jego szwów, ponieważ to właśnie tam najczęściej ukrywają się owady i ich jaja.
              </p>

              <p>
                Należy zwrócić uwagę na <strong>ciemne kropki</strong> (odchody pluskiew), drobne <strong>plamki krwi</strong> na pościeli oraz <strong>wylinki</strong>, czyli puste pancerzyki pozostawiane po linieniu.
              </p>

              <p>
                Kolejnym krokiem jest sprawdzenie <strong>ramy łóżka, stelaża oraz szczelin w drewnie</strong>. Pluskwy bardzo często chowają się w trudno dostępnych miejscach, szczególnie w okolicach łączeń i śrub.
              </p>

              <p>
                Warto również skontrolować <strong>listwy przypodłogowe</strong>, przestrzeń za zagłówkiem oraz okolice gniazdek elektrycznych, ponieważ owady przemieszczają się po całym pomieszczeniu.
              </p>

              <p>
                W przypadku zauważenia nawet pojedynczych oznak obecności pluskiew, zaleca się szybkie działanie, ponieważ populacja może bardzo szybko się rozprzestrzenić.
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