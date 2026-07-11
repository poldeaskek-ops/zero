import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Co wyróżnia ZeroPluskiew.pl w usuwaniu pluskiew?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                ZeroPluskiew.pl oferuje profesjonalne zwalczanie pluskiew w Biłgoraju, wykorzystując sprawdzone metody dezynsekcji pozwalające eliminować owady na każdym etapie ich rozwoju. Działamy sprawnie, skutecznie i z zachowaniem pełnej dyskrecji.
              </p>

              <p>
                Łączymy nowoczesne technologie z praktycznym doświadczeniem, dzięki czemu skutecznie usuwamy zarówno dorosłe osobniki, jak i jaja oraz młode formy rozwojowe. Pozwala to znacząco zmniejszyć ryzyko nawrotu infestacji.
              </p>

              <p>
                Jeśli zauważasz ślady po ukąszeniach, drobne plamy krwi na pościeli lub inne objawy obecności pluskiew, nie warto zwlekać z działaniem. Wczesna interwencja zwiększa skuteczność zabiegu i ogranicza dalsze rozprzestrzenianie się problemu.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/ddd.png"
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