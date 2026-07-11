import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak dochodzi do pojawienia się pluskiew?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy mogą pojawić się w każdym domu i nie ma to związku z poziomem czystości. Zazwyczaj nie są efektem zaniedbań, lecz zostają nieświadomie przeniesione przez człowieka – najczęściej w bagażu, ubraniach albo wraz z używanymi meblami.
              </p>

              <p>
             Częstą drogą ich rozprzestrzeniania są podróże. Nawet krótki pobyt w hotelu czy wynajmowanym mieszkaniu może wystarczyć, aby owady „zaczepiły się” o walizkę lub odzież i trafiły do kolejnego miejsca. Źródłem problemu bywają też rzeczy z drugiej ręki, a w blokach i kamienicach dodatkowo ich migracja.
              </p>

              <p>
               Na ich obecność mogą wskazywać swędzące ślady po ukąszeniach pojawiające się rano, drobne plamki krwi na pościeli oraz ciemne kropki w pobliżu łóżka. Kluczowe jest szybkie działanie – im wcześniej podejmie się interwencję, tym łatwiej pozbyć się problemu.<span className="block mt-4 font-semibold text-zinc-900">
📞 Zadzwoń teraz: +48 512 839 204 — szybka interwencja.
</span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_rzeszow.png"
                alt="Usuwanie pluskiew Rzeszów"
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