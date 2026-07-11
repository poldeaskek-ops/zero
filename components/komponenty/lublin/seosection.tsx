import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Skąd biorą się pluskwy i jak skutecznie je zwalczyć?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy mogą pojawić się w każdym mieszkaniu, niezależnie od poziomu czystości. Ich obecność nie jest wynikiem zaniedbań, lecz najczęściej efektem przypadkowego przeniesienia przez ludzi, bagaże, odzież lub meble.
              </p>

              <p>
             Do ich pojawienia się często dochodzi po podróżach. Wystarczy krótki pobyt w hotelu czy wynajmowanym apartamencie, aby owady ukryły się w walizce, ubraniach lub torbie. Innym źródłem problemu bywają używane meble, a w budynkach wielorodzinnych także migracja między sąsiednimi mieszkaniami.
              </p>

              <p>
               Sygnały ostrzegawcze to przede wszystkim swędzące zmiany skórne po nocy, drobne ślady krwi na tkaninach oraz ciemne punkty w pobliżu łóżka. W takiej sytuacji warto działać szybko – im wcześniej zostanie podjęta interwencja, tym większa skuteczność usunięcia problemu i mniejsze ryzyko jego dalszego rozprzestrzeniania.<span className="block mt-4 font-semibold text-zinc-900">
📞 Zadzwoń teraz: +48 512 839 204 — szybka interwencja.
</span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_lublin.png"
                alt="Usuwanie pluskiew Lublin"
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