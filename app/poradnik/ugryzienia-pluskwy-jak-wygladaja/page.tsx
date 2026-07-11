import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function BedbugBitesInfo() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          
          {/* LEWA STRONA - TEKST */}
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight text-zinc-900 lg:text-4xl">
              Ugryzienia pluskwy – jak{" "}
              <span className="text-blue-600">wyglądają?</span>
            </h2>

            <div className="mt-10 space-y-6 text-lg leading-relaxed text-zinc-600">
              <p>
                <strong>Ugryzienia pluskiew</strong> najczęściej pojawiają się w nocy,
                gdy owady żerują na śpiącej osobie. Charakterystyczne jest to, że
                nie zawsze są od razu widoczne – u części osób reakcja pojawia się
                dopiero po kilku godzinach lub nawet dniach.
              </p>

              <p>
                Typowym objawem są <strong>małe, czerwone bąble</strong>, często
                ułożone w linię lub skupiska po kilka ukąszeń. Najczęściej występują
                na <strong>ramionach, nogach, plecach i szyi</strong>, czyli w miejscach
                odsłoniętych podczas snu.
              </p>

              <p>
                Ugryzienia mogą powodować <strong>silne swędzenie</strong>, pieczenie
                oraz miejscowe zaczerwienienie skóry. U osób wrażliwych mogą pojawić się
                także reakcje alergiczne lub większe obrzęki.
              </p>

              <p>
                W przeciwieństwie do komarów, ukąszenia pluskiew często występują
                <strong> w regularnych liniach lub grupach</strong>, co jest jednym
                z kluczowych sygnałów diagnostycznych.
              </p>

              <p>
                Jeśli takie objawy pojawiają się regularnie po przebudzeniu, istnieje
                duże prawdopodobieństwo obecności pluskiew w łóżku lub w jego okolicy.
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