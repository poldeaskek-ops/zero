import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda kombinowana – Nisko",
      desc: "Łączy oprysk chemiczny, ULV i/lub temperaturę. Najwyższa skuteczność przy dużych infestacjach.",
    },
    {
      title: "Obróbka termiczna – Nisko",
      desc: "Metoda bez chemii. Wysoka temperatura eliminuje pluskwy na każdym etapie rozwoju, w tym jaja.",
    },
    {
      title: "Zamgławianie ULV – Nisko",
      desc: "Mikroskopijna mgła dociera do szczelin, materacy i trudno dostępnych miejsc.",
    },
    {
      title: "Oprysk ciśnieniowy – Nisko",
      desc: "Podstawowa metoda punktowego zwalczania pluskiew w miejscach ich występowania.",
    },
  ];

  return (
    <section className="mt-24 pb-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Metody zwalczania pluskiew w Nisku
          </h2>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Dobór metody zależy od skali infestacji oraz rodzaju obiektu.
            Każde zlecenie w Nisku wymaga indywidualnej diagnostyki i odpowiedniej technologii.
          </p>
        </div>

        {/* CONTENT */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">

          {/* LEWA - KARTY */}
          <div className="grid gap-5">
            {methods.map((method, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex gap-4">
                  <div className="mt-1">
                    <ShieldCheck className="text-blue-600 w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-zinc-900 group-hover:text-blue-600 transition">
                      {method.title}
                    </h3>

                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                      {method.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PRAWA - TEKST SEO */}
          <div className="space-y-6">

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Profesjonalne zwalczanie pluskiew w Nisku
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Profesjonalne <strong>zwalczanie pluskiew w Nisku</strong> wymaga zastosowania
                sprawdzonych metod, które eliminują owady na każdym etapie rozwoju.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dlaczego pluskwy wracają?
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                W budynkach wielorodzinnych w Nisku pluskwy mogą przemieszczać się między mieszkaniami,
                dlatego niepełna dezynsekcja często prowadzi do nawrotów problemu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dobór technologii
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Każda <strong>dezynsekcja pluskiew w Nisku</strong> poprzedzona jest analizą
                oraz doborem technologii: ULV, oprysk lub metoda termiczna.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-6">
              <p className="text-sm text-blue-700 font-medium leading-relaxed">
                Skuteczność zabiegu zależy od doświadczenia i właściwego doboru metody.
                Nieprawidłowe działania mogą prowadzić do szybkiego nawrotu infestacji.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}