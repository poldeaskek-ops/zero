import React from "react";
import { Phone, Mail, MapPin, Upload } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          
          {/* LEWA STRONA */}
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight text-zinc-900 lg:text-4xl">
              Kontakt –{" "}
              <span className="text-blue-600">ZeroPluskiew.pl</span>
            </h2>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-600">
              <p>
                Jesteśmy dostępni w przypadku podejrzenia pluskiew oraz pilnych interwencji.
              </p>

              <p>
                Najlepiej działa szybka reakcja – im wcześniej zgłosisz problem,
                tym łatwiej go usunąć.
              </p>
            </div>
          </div>

          {/* PRAWA STRONA */}
          <div className="mx-auto w-full max-w-md space-y-6">

            {/* KONTAKT BOX */}
            <div className="rounded-3xl bg-zinc-50 p-8 shadow-xl ring-1 ring-zinc-200">
              <h3 className="text-2xl font-extrabold text-zinc-900">
                Dane kontaktowe
              </h3>

              <div className="mt-6 space-y-4 text-zinc-700">
                <div className="flex items-center gap-3">
                  <Phone className="text-blue-600" />
                  <a href="tel:+48690211377" className="hover:text-blue-600">
                    690 211 377
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="text-blue-600" />
                  <a href="mailto:kontakt@zeropluskiew.pl" className="hover:text-blue-600">
                    kontakt@zeropluskiew.pl
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="text-blue-600 mt-1" />
                  <div>
                    <p>ZeroPluskiew.pl</p>
                    <p>ul. Przykładowa 12</p>
                    <p>37-450 Stalowa Wola</p>
                  </div>
                </div>
              </div>
            </div>

            {/* UPLOAD BOX */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-md">
              <h3 className="text-xl font-extrabold text-zinc-900">
                Wyślij zdjęcie problemu
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                Prześlij zdjęcie, a ocenimy sytuację i oddzwonimy.
              </p>

              <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 p-6 text-center transition hover:border-blue-600 hover:bg-blue-50">
                <Upload className="mb-2 text-blue-600" />
                <span className="text-sm font-semibold text-zinc-700">
                  Kliknij lub przeciągnij zdjęcie
                </span>
                <span className="text-xs text-zinc-500">
                  JPG, PNG, max 10MB
                </span>
                <input type="file" className="hidden" />
              </label>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}