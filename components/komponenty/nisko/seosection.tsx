import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Masz problem z pluskwami? Sprawdź, skąd się biorą.
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy mogą pojawić się praktycznie w każdym mieszkaniu, niezależnie od poziomu czystości. Wbrew powszechnym mitom ich obecność nie świadczy o zaniedbaniach – owady te przenoszą się wraz z ludźmi, bagażami, meblami czy innymi przedmiotami.
              </p>

              <p>
             Do infestacji bardzo często dochodzi po powrocie z wyjazdu. Pluskwy mogą ukrywać się w walizkach, odzieży lub plecakach po pobycie w hotelu, pensjonacie czy wynajmowanym apartamencie. Zdarza się również, że trafiają do mieszkania wraz z używanymi meblami lub przemieszczają się pomiędzy sąsiednimi lokalami w blokach.
              </p>

              <p>
               Swędzące ugryzienia pojawiające się po nocy, drobne ślady krwi na pościeli czy ciemne punkty w pobliżu łóżka, powinny skłonić do szybkiego działania. Im wcześniej zostanie przeprowadzona profesjonalna dezynsekcja, tym łatwiej zatrzymać rozwój problemu i zapobiec rozprzestrzenieniu się pluskiew.<span className="block mt-4 font-semibold text-zinc-900">
📞 Zadzwoń teraz: +48 512 839 204 — szybka interwencja.
</span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/nisko_pluskwy.png"
                alt="Usuwanie pluskiew Nisko"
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