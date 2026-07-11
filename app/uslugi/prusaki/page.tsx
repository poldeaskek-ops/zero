import React from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export default function Whyus() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* GÓRNA SEKCJA */}
        <div className="grid items-start gap-12 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-zinc-900 lg:text-3xl">
              Profesjonalne{" "}
              <span className="text-blue-600">usuwanie prusaków.</span>
            </h2>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-600">

              <p>
                <strong>ZeroPluskiew.pl</strong> specjalizuje się w{" "}
                <strong>skutecznym usuwaniu prusaków</strong> z mieszkań, domów,
                hoteli, pensjonatów oraz <strong>obiektów komercyjnych</strong>.
                Dzięki <strong>wieloletniemu doświadczeniu</strong> oraz
                profesjonalnym metodom dezynsekcji skutecznie eliminujemy problem.
              </p>

              <p>
                Wykorzystujemy <strong>nowoczesne metody zwalczania prusaków</strong>,
                takie jak <strong>oprysk ciśnieniowy</strong>,
                <strong> zamgławianie ULV</strong> oraz{" "}
                <strong>metody żelowe</strong>. Pozwala to skutecznie usuwać{" "}
                <strong>dorosłe prusaki</strong>, <strong>nimfy</strong> oraz{" "}
                <strong>jaja</strong>, docierając również do trudno dostępnych
                miejsc, w których najczęściej ukrywają się szkodniki.
                Dzięki odpowiedniej technologii ograniczamy{" "}
                <strong>ryzyko ponownego pojawienia się prusaków</strong>.
              </p>

              <p>
                Świadczymy usługi na terenie{" "}
                <strong className="font-semibold">

                  <Link href="/prusaki/rzeszow" className="text-blue-600 hover:underline">
                    Rzeszowa
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/stalowawola" className="text-blue-600 hover:underline">
                    Stalowej Woli
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/sandomierz" className="text-blue-600 hover:underline">
                    Sandomierza
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/lublin" className="text-blue-600 hover:underline">
                    Lublina
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/krasnik" className="text-blue-600 hover:underline">
                    Kraśnika
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/ostrowiecswietokrzyski" className="text-blue-600 hover:underline">
                    Ostrowca Świętokrzyskiego
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/bilgoraj" className="text-blue-600 hover:underline">
                    Biłgoraja
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/tarnobrzeg" className="text-blue-600 hover:underline">
                    Tarnobrzega
                  </Link>
                  ,{" "}

                  <Link href="/prusaki/lezajsk" className="text-blue-600 hover:underline">
                    Leżajska
                  </Link>{" "}
                  oraz{" "}

                  <Link href="/prusaki/nisko" className="text-blue-600 hover:underline">
                    Niska
                  </Link>.

                </strong>{" "}
                Zapewniamy szybkie terminy realizacji, pełną dyskrecję oraz
                gwarancję skuteczności wykonywanych zabiegów.
              </p>

            </div>


            {/* TELEFON + EMAIL */}
            <div className="mt-10 flex flex-wrap gap-3">

              <a
                href="tel:+48123456789"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                <Phone size={20} />
                <span>Zadzwoń: 123 456 789</span>
              </a>


              <a
                href="mailto:kontakt@zeropluskwiew.pl"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-600 bg-white px-4 py-3 text-base font-semibold text-blue-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
              >
                <Mail size={20} />
                <span>kontakt@zeropluskwiew.pl</span>
              </a>

            </div>

          </div>



          {/* PRAWA STRONA */}
          <div className="rounded-2xl bg-zinc-50 p-6 shadow-lg ring-1 ring-zinc-200">

            <h2 className="text-2xl font-extrabold leading-tight text-zinc-900">
              Dlaczego{" "}
              <span className="text-blue-600">ZeroPluskiew.pl?</span>
            </h2>


            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-zinc-600">

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-600">
                  ✔
                </span>
                <p>
                  Każde zlecenie rozpoczynamy od dokładnej analizy miejsca
                  występowania prusaków, dzięki czemu dobieramy
                  najskuteczniejszą metodę zwalczania.
                </p>
              </div>


              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-600">
                  ✔
                </span>
                <p>
                  Korzystamy z certyfikowanych preparatów oraz profesjonalnego
                  sprzętu stosowanego przez firmy DDD.
                </p>
              </div>


              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-600">
                  ✔
                </span>
                <p>
                  Eliminujemy dorosłe prusaki, nimfy oraz jaja, dzięki czemu
                  skuteczność zabiegów jest znacznie wyższa niż w przypadku
                  domowych metod.
                </p>
              </div>


              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-600">
                  ✔
                </span>
                <p>
                  Pracujemy szybko, dyskretnie i terminowo, minimalizując
                  utrudnienia dla mieszkańców oraz firm.
                </p>
              </div>

            </div>



            {/* GWARANCJA */}
            <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5">

              <h3 className="flex items-center gap-2 text-lg font-bold text-zinc-900">
                🛡️ Gwarancja skuteczności
              </h3>


              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Jeżeli sytuacja będzie tego wymagała, wykonujemy kolejny zabieg
                zgodnie z warunkami udzielonej gwarancji.
              </p>


              <div className="mt-5 space-y-3">

                <div className="flex items-center gap-3">
                  <span className="text-green-600">✔</span>
                  <p className="text-sm">Fachowe doradztwo</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-green-600">✔</span>
                  <p className="text-sm">Szczegółowe zalecenia po zabiegu</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-green-600">✔</span>
                  <p className="text-sm">Stały kontakt i wsparcie</p>
                </div>

              </div>


              <p className="mt-5 text-[11px] italic leading-relaxed text-zinc-500">
                *Gwarancja udzielana jest pod warunkiem zastosowania się do
                zaleceń przekazanych przez technika po wykonaniu usługi.
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}