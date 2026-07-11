import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
Co sprawia, że ZeroPluskiew.pl jest skuteczne w walce z pluskwami?        </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                ZeroPluskiew.pl oferuje profesjonalne zwalczanie pluskiew na terenie Rzeszowa, oparte na sprawdzonych i skutecznych metodach eliminacji insektów na wszystkich etapach ich rozwoju. Działamy sprawnie, dyskretnie i skutecznie, pomagając mieszkańcom Rzeszowa pozbyć się problemu często już po pierwszym zabiegu.
              </p>

              <p>
              Korzystamy z nowoczesnych technologii oraz wieloletniego doświadczenia, co przekłada się na realne efekty oraz bezpieczeństwo domowników. Zapewniamy kompleksowe usuwanie pluskiew, obejmujące zarówno dorosłe osobniki, jak i formy młodociane oraz jaja.
              </p>

              <p>
               W przypadku zauważenia ukąszeń po nocy, śladów krwi na pościeli lub innych oznak obecności pluskiew, warto nie zwlekać z działaniem. Szybka reakcja zwiększa skuteczność zabiegu i ogranicza ryzyko dalszego rozprzestrzeniania się szkodników.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/ddd.png"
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