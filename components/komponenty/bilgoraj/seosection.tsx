import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak pluskwy trafiają do mieszkań i jak się ich pozbyć?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy mogą pojawić się zarówno w mieszkaniach, jak i domach, niezależnie od poziomu higieny. Ich obecność zwykle nie wynika z braku czystości, lecz z przypadkowego przyniesienia ich z zewnątrz.
              </p>

              <p>
                Najczęściej problem zaczyna się po podróży, noclegu poza domem lub kontakcie z zainfekowanymi przedmiotami. Owady mogą ukryć się w walizkach, ubraniach, plecakach czy używanych meblach. W blokach mieszkalnych w Biłgoraju zdarza się również ich przemieszczanie pomiędzy lokalami.
              </p>

              <p>
                Pierwsze objawy obecności pluskiew to zazwyczaj swędzące ślady po ukąszeniach, niewielkie plamy krwi na pościeli oraz ciemne punkty w okolicach łóżka lub materaca. Szybka reakcja znacząco zwiększa szanse na skuteczne usunięcie problemu i ograniczenie dalszego rozwoju infestacji.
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
                src="/images/pluskwy_stalowa_wola.png"
                alt="Usuwanie pluskiew Biłgoraj"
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