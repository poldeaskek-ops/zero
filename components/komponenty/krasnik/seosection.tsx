import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Skąd pojawiają się pluskwy ?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
Pluskwy mogą pojawić się w każdym mieszkaniu, niezależnie od poziomu higieny. Najczęściej nie są skutkiem zaniedbań, lecz przypadkowego przeniesienia przez człowieka – w bagażu, ubraniach lub wraz z używanymi meblami.              </p>

              <p>
Częstą drogą ich rozprzestrzeniania są podróże. Wystarczy nocleg w hotelu lub wynajmowanym mieszkaniu, aby owady mogły ukryć się w walizce czy torbie i zostać przeniesione do domu. Źródłem problemu bywa również zakup mebli z drugiej ręki, a w budynkach wielorodzinnych – przemieszczanie się pluskiew pomiędzy lokalami.              </p>

              <p>
               Pierwsze oznaki ich obecności to m.in. swędzące ukąszenia pojawiające się po nocy, drobne plamki krwi na pościeli oraz ciemne ślady odchodów w okolicach łóżka. W takiej sytuacji kluczowe jest szybkie działanie.<span className="block mt-4 font-semibold text-zinc-900">
📞 Zadzwoń teraz: +48 512 839 204 — szybka interwencja.
</span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_krasnik.png"
                alt="Usuwanie pluskiew Kraśnik"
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