import React from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export default function ForCompanies() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-zinc-900 lg:text-4xl">
              Profesjonalna{" "}
              <span className="text-blue-600">
                dezynsekcja dla firm
              </span>
            </h2>


            <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-600">

              <p>
                <strong>ZeroPluskiew.pl</strong> realizuje profesjonalne usługi
                <strong> dezynsekcji dla firm i obiektów komercyjnych</strong>.
                Obsługujemy między innymi{" "}
                <strong>hotele, restauracje, pensjonaty, magazyny, sklepy,
                biura oraz zakłady produkcyjne</strong>, zapewniając skuteczne
                zwalczanie szkodników oraz utrzymanie wysokiego poziomu
                higieny.
              </p>


              <p>
                Specjalizujemy się w zwalczaniu{" "}
                <strong>pluskiew, prusaków, karaluchów oraz innych owadów
                szkodliwych</strong>. Każde zlecenie rozpoczynamy od dokładnej
                analizy obiektu, identyfikacji problemu oraz dobrania
                odpowiedniej technologii zabiegu.
              </p>


              <p>
                Oferujemy zarówno{" "}
                <strong>jednorazowe interwencje</strong>, jak również{" "}
                <strong>stałą obsługę DDD dla firm</strong>. Przygotowujemy
                indywidualne harmonogramy działań dostosowane do specyfiki
                obiektu oraz wymagań sanitarnych.
              </p>


              <p>
                Stosujemy profesjonalny sprzęt oraz{" "}
                <strong>certyfikowane preparaty</strong> wykorzystywane przez
                specjalistyczne firmy DDD. W zależności od sytuacji wykonujemy
                między innymi <strong>opryski, zamgławianie ULV,
                zabiegi żelowe oraz działania prewencyjne</strong>.
              </p>


              <p>
                Nasze działania pomagają firmom spełniać wymagania związane z{" "}
                <strong>higieną, bezpieczeństwem sanitarnym oraz systemami
                HACCP</strong>. Po wykonaniu usługi przekazujemy zalecenia
                dotyczące dalszego postępowania oraz ograniczenia ryzyka
                ponownego pojawienia się szkodników.
              </p>


              <p>
                Obsługujemy firmy na terenie{" "}
                <strong>
                  <Link href="/rzeszow" className="text-blue-600 hover:underline">
                    Rzeszowa
                  </Link>
                  ,{" "}
                  <Link href="/stalowa-wola" className="text-blue-600 hover:underline">
                    Stalowej Woli
                  </Link>
                  ,{" "}
                  <Link href="/sandomierz" className="text-blue-600 hover:underline">
                    Sandomierza
                  </Link>
                  ,{" "}
                  <Link href="/lublin" className="text-blue-600 hover:underline">
                    Lublina
                  </Link>
                  </strong>{" "}
                oraz okolic, zapewniając szybkie terminy realizacji,
                dyskrecję i profesjonalną obsługę.
              </p>

            </div>



            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-3">

              <a
                href="tel:+48123456789"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                <Phone size={20}/>
                <span>Kontakt dla firm</span>
              </a>


              <a
                href="mailto:kontakt@zeropluskwiew.pl"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-600 bg-white px-5 py-3 text-base font-semibold text-blue-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
              >
                <Mail size={20}/>
                <span>Zapytaj o wycenę</span>
              </a>

            </div>

          </div>



          {/* PRAWA STRONA */}
          <div className="rounded-3xl bg-zinc-50 p-8 shadow-xl ring-1 ring-zinc-200">


            <h3 className="text-2xl font-extrabold text-zinc-900">
              Dlaczego firmy wybierają{" "}
              <span className="text-blue-600">
                ZeroPluskiew.pl?
              </span>
            </h3>


            <div className="mt-8 space-y-6 text-base leading-relaxed text-zinc-600">


              <div className="flex items-start gap-4">
                <span className="mt-1 text-2xl text-green-600">✔</span>
                <p>
                  Szybka reakcja oraz możliwość realizacji pilnych zgłoszeń,
                  gdy obecność szkodników zagraża działalności firmy.
                </p>
              </div>


              <div className="flex items-start gap-4">
                <span className="mt-1 text-2xl text-green-600">✔</span>
                <p>
                  Dyskretne zabiegi wykonywane z myślą o komforcie pracowników
                  oraz klientów obiektu.
                </p>
              </div>


              <div className="flex items-start gap-4">
                <span className="mt-1 text-2xl text-green-600">✔</span>
                <p>
                  Indywidualne programy stałej obsługi DDD dla hoteli,
                  gastronomii, magazynów i przedsiębiorstw.
                </p>
              </div>


              <div className="flex items-start gap-4">
                <span className="mt-1 text-2xl text-green-600">✔</span>
                <p>
                  Profesjonalne preparaty, sprzęt oraz metody zgodne ze
                  standardami branży DDD.
                </p>
              </div>


              <div className="flex items-start gap-4">
                <span className="mt-1 text-2xl text-green-600">✔</span>
                <p>
                  Możliwość dokumentacji wykonanych zabiegów oraz zaleceń
                  dla personelu obiektu.
                </p>
              </div>


              <div className="flex items-start gap-4">
                <span className="mt-1 text-2xl text-green-600">✔</span>
                <p>
                  Skuteczna eliminacja pluskiew, prusaków, karaluchów oraz
                  innych zagrożeń sanitarnych.
                </p>
              </div>


            </div>



            {/* GWARANCJA */}
            <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5">

              <h3 className="text-lg font-bold text-zinc-900">
                🛡️ Stała współpraca i bezpieczeństwo
              </h3>


              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Zapewniamy firmom kompleksową obsługę DDD, regularne kontrole
                oraz szybkie działania interwencyjne w przypadku pojawienia się
                problemu.
              </p>


              <div className="mt-5 space-y-3">

                <div className="flex gap-3">
                  <span className="text-green-600">✔</span>
                  <p className="text-sm">
                    Indywidualny plan działań dla obiektu
                  </p>
                </div>

                <div className="flex gap-3">
                  <span className="text-green-600">✔</span>
                  <p className="text-sm">
                    Profesjonalne doradztwo i zalecenia
                  </p>
                </div>

                <div className="flex gap-3">
                  <span className="text-green-600">✔</span>
                  <p className="text-sm">
                    Stały kontakt i szybka reakcja
                  </p>
                </div>

              </div>

            </div>


          </div>

        </div>

      </div>
    </section>
  );
}