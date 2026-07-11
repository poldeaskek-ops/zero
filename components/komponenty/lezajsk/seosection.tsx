import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Skąd biorą się pluskwy i jak skutecznie się ich pozbyć?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pojawienie się pluskiew nie ma związku z poziomem higieny. Owady mogą zostać przypadkowo przyniesione do domu wraz z bagażem, odzieżą, używanymi meblami lub innymi przedmiotami, a następnie szybko się rozmnażają.
              </p>

              <p>
                Częstą przyczyną infestacji są wyjazdy oraz noclegi poza domem. Pluskwy potrafią ukryć się w walizkach i ubraniach, a po powrocie przenieść się do mieszkania. W blokach mogą również przemieszczać się pomiędzy lokalami przez szczeliny, piony instalacyjne czy korytarze.
              </p>

              <p>
                Pierwszymi oznakami obecności pluskiew są najczęściej swędzące ślady po ukąszeniach, niewielkie plamki krwi na pościeli oraz ciemne odchody w pobliżu łóżka lub materaca. Szybkie podjęcie działań zwiększa szansę na całkowite usunięcie problemu i ogranicza jego dalsze rozprzestrzenianie się.
                <span className="block mt-4 font-semibold text-zinc-900">
                  📞 Zadzwoń: +48 512 839 204 — szybka pomoc w Leżajsku i okolicach.
                </span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_stalowa_wola.png"
                alt="Usuwanie pluskiew Leżajsk"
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