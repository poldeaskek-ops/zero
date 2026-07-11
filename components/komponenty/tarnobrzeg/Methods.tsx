import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda łączona",
      desc: "Łączy oprysk chemiczny, technologię ULV oraz – w zależności od skali problemu – metody termiczne, co pozwala działać wielotorowo i skutecznie w różnych warunkach. Oprysk chemiczny eliminuje dorosłe osobniki oraz miejsca ich bytowania, ULV dociera do trudno dostępnych szczelin i przestrzeni, a temperatura pozwala zwalczać również owady w fazie ukrytej, w tym jaja. Takie połączenie metod zwiększa skuteczność zabiegu i minimalizuje ryzyko przetrwania pasożytów – również w mieszkaniach na terenie Sandomierza.",
    },
    {
      title: "Zamgławianie ULV",
      desc: "Mikroskopijna mgła wnika w szczeliny, materace oraz inne trudno dostępne miejsca, docierając do głęboko ukrytych kryjówek pluskiew. W Sandomierzu metoda ta sprawdza się szczególnie w blokach i starszej zabudowie, gdzie owady mogą występować w wielu strefach jednocześnie.",
    },
    {
      title: "Oprysk ciśnieniowy",
      desc: "Podstawowa metoda punktowego zwalczania pluskiew polegająca na precyzyjnym aplikowaniu preparatu w miejscach ich bytowania oraz ukrycia. Zabieg wykonywany jest z użyciem specjalistycznego sprzętu, który umożliwia dokładne dotarcie do szczelin, listew przypodłogowych i mebli – również w lokalach na terenie Sandomierza.",
    },
  ];

  return (
    <section className="mt-16 pb-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-3xl font-extrabold text-zinc-900 tracking-tight">
            Metody zwalczania pluskiew Sandomierz
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-zinc-600">
            Dobór metody zależy od skali infestacji oraz rodzaju obiektu.
            W Sandomierzu kluczowe jest precyzyjne podejście i odpowiednia technologia,
            aby skutecznie wyeliminować problem pluskiew.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid gap-14 lg:grid-cols-2">

          {/* LEFT */}
          <div className="space-y-6">
            {methods.map((method, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-zinc-100 bg-white p-7 shadow-sm transition hover:shadow-md"
              >
                <div className="flex gap-4">
                  <div className="mt-1">
                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 group-hover:text-blue-600 transition">
                      {method.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {method.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Profesjonalne zwalczanie pluskiew Sandomierz
              </h3>

              <p className="mt-4 text-zinc-600 leading-relaxed">
                Skuteczna dezynsekcja wymaga metod, które działają na wszystkie stadia rozwoju pluskiew.
                Tylko wtedy możliwe jest trwałe usunięcie problemu i ograniczenie ryzyka nawrotu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dlaczego problem wraca?
              </h3>

              <p className="mt-4 text-zinc-600 leading-relaxed">
                W Sandomierzu pluskwy często przemieszczają się między mieszkaniami przez instalacje,
                szczeliny konstrukcyjne i wentylację. Dlatego częściowe działania nie dają trwałego efektu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dobór technologii
              </h3>

              <p className="mt-4 text-zinc-600 leading-relaxed">
                Każda dezynsekcja pluskiew w Sandomierzu poprzedzona jest analizą warunków i skali problemu.
                Na tej podstawie dobieramy ULV, oprysk lub metody łączone.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-sm leading-relaxed text-blue-700 font-medium">
                Każdy przypadek wymaga indywidualnego podejścia — błędny dobór metody może prowadzić do
                częściowej eliminacji problemu i jego nawrotu.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}