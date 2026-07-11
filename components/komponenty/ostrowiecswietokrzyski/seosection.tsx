import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak rozpoznać pluskwy i skutecznie się ich pozbyć?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy mogą pojawić się w każdym mieszkaniu, niezależnie od poziomu czystości. Ich obecność nie wynika z braku higieny, lecz najczęściej z przypadkowego przeniesienia przez ludzi, bagaże, odzież lub używane meble w Ostrowcu Świętokrzyskim i okolicach.
              </p>

              <p>
                Do ich pojawienia często dochodzi po podróżach. Wystarczy noc w hotelu lub wynajmowanym mieszkaniu, aby owady mogły zostać przeniesione w walizce czy ubraniach. W budynkach wielorodzinnych w Ostrowcu Świętokrzyskim problem może się także rozprzestrzeniać pomiędzy sąsiednimi lokalami.
              </p>

              <p>
                Pierwsze objawy obecności pluskiew to swędzące ukąszenia pojawiające się po nocy, drobne plamy krwi na pościeli oraz ciemne ślady w pobliżu łóżka i materaca. W takiej sytuacji kluczowa jest szybka reakcja – im wcześniej zostanie przeprowadzona dezynsekcja, tym większa skuteczność.
                
                <span className="block mt-4 font-semibold text-zinc-900">
                  📞 Zadzwoń teraz: +48 512 839 204 — szybka interwencja.
                </span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_ostrowiecswietokrzyski.png"
                alt="Usuwanie pluskiew Ostrowiec Świętokrzyski"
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