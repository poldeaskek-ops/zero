import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak skutecznie pozbyć się pluskiew z mieszkania?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Pluskwy mogą pojawić się zarówno w nowych, jak i starszych budynkach. Ich obecność nie świadczy o braku higieny – najczęściej trafiają do mieszkań wraz z bagażem, używanymi przedmiotami lub przemieszczają się pomiędzy lokalami.
              </p>

              <p>
                Do infestacji często dochodzi po wyjazdach służbowych i wakacyjnych, kiedy owady zostają nieświadomie przywiezione z hoteli lub apartamentów. Ryzyko zwiększa także zakup używanych mebli oraz kontakt z miejscami, w których problem już występował.
              </p>

              <p>
                Pierwszymi objawami są najczęściej swędzące ślady po ukąszeniach, niewielkie plamki krwi na pościeli oraz ciemne punkty w okolicy łóżka lub materaca. Szybka reakcja pozwala ograniczyć rozprzestrzenianie się pluskiew i zwiększa szansę na skuteczne usunięcie problemu już podczas pierwszych działań.
                <span className="block mt-4 font-semibold text-zinc-900">
                  📞 Zadzwoń: +48 512 839 204 — szybka pomoc w Sandomierzu i okolicy.
                </span>
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_sandomierz.png"
                alt="Usuwanie pluskiew Sandomierz"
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