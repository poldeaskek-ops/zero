import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Co wyróżnia ZeroPluskiew.pl podczas zwalczania pluskiew?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Specjalizujemy się w profesjonalnym usuwaniu pluskiew na terenie Sandomierza i okolic. Każde zgłoszenie traktujemy indywidualnie, dobierając technologię odpowiednią do skali problemu oraz rodzaju obiektu. Naszym celem jest trwała eliminacja owadów przy zachowaniu pełnego bezpieczeństwa mieszkańców.
              </p>

              <p>
                Korzystamy ze sprawdzonych preparatów oraz nowoczesnych metod, takich jak oprysk ciśnieniowy i zamgławianie ULV. Dzięki zdobytemu doświadczeniu skutecznie eliminujemy dorosłe pluskwy oraz ich kolejne stadia rozwoju, ograniczając ryzyko ponownego pojawienia się problemu.
              </p>

              <p>
                Jeśli zauważysz charakterystyczne ślady po ukąszeniach, plamki krwi na pościeli lub inne oznaki obecności pluskiew, nie warto zwlekać z interwencją. Wczesne podjęcie działań pozwala szybciej opanować infestację i zwiększa skuteczność całego procesu dezynsekcji.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/ddd.png"
                alt="Profesjonalne usuwanie pluskiew Sandomierz"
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