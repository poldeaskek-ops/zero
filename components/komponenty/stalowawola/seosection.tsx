import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Pluskwy - skąd się biorą i jak je szybko usunąć?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy w mieszkaniach pojawiają się najczęściej całkowicie przypadkowo. Wbrew popularnym opiniom nie mają związku z brudem ani złymi warunkami higienicznymi. To pasożyty, które „podróżują” razem z ludźmi i ich rzeczami, a następnie szybko rozprzestrzeniają się w nowym miejscu.
              </p>

              <p>
              Najczęstszym źródłem ich pojawienia się są podróże – pluskwy bardzo łatwo przenoszą się w bagażu po pobycie w hotelach, hostelach czy wynajmowanych mieszkaniach. Wystarczy kontakt z zainfekowanym łóżkiem lub meblem, aby owady trafiły do walizki i zostały przeniesione do domu.
              </p>

              <p>
                Jeśli zauważyłeś ugryzienia po nocy, plamki krwi na pościeli lub inne
                oznaki obecności pluskiew — warto działać szybko, aby uniknąć
                rozprzestrzenienia się problemu w mieszkaniu. <span className="block mt-4 font-semibold text-zinc-900">
📞 Zadzwoń teraz: +48 512 839 204 — szybka interwencja.
</span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_stalowa_wola.png"
                alt="Usuwanie pluskiew Stalowa Wola"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
          </div>

        </div>
      </div>
    </section>
  );
}