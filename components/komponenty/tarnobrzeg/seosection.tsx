import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Usuwanie pluskiew w Tarnobrzegu – kiedy warto działać?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy to owady, które bardzo szybko się rozmnażają i przez długi czas mogą pozostawać niezauważone. Najczęściej ukrywają się w materacach, ramach łóżek, meblach tapicerowanych oraz szczelinach ścian i listew przypodłogowych.
              </p>

              <p>
                Do mieszkań trafiają przypadkowo – mogą zostać przyniesione z hotelu, środków transportu, akademików, a także wraz z używanymi meblami lub bagażem. W blokach wielorodzinnych zdarza się również, że przemieszczają się pomiędzy sąsiadującymi lokalami.
              </p>

              <p>
                Jeżeli zauważysz swędzące ukąszenia, niewielkie plamki krwi na pościeli lub charakterystyczne ciemne ślady w pobliżu łóżka, nie warto zwlekać z reakcją. Dezynsekcja pozwala ograniczyć rozwój infestacji i zwiększa szansę na całkowite wyeliminowanie pluskiew.
                

                <span className="block mt-4 font-semibold text-zinc-900">
                  📞 Zadzwoń: +48 512 839 204 — szybka pomoc w Tarnobrzegu.
                </span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_tarnobrzeg.png"
                alt="Usuwanie pluskiew Tarnobrzeg"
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