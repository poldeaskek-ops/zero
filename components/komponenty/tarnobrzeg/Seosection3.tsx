import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Profesjonalne usuwanie pluskiew w Tarnobrzegu – dlaczego warto nam zaufać?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                Specjalizujemy się w skutecznym zwalczaniu pluskiew na terenie
                Tarnobrzega i okolic. Każde zlecenie poprzedzamy analizą skali
                problemu, dzięki czemu możemy dobrać metodę najlepiej dopasowaną
                do konkretnego mieszkania, domu lub lokalu użytkowego.
              </p>

              <p>
                Korzystamy z profesjonalnych preparatów oraz nowoczesnych
                technologii, takich jak oprysk ciśnieniowy i zamgławianie ULV.
                Naszym celem jest usunięcie całej populacji pluskiew, w tym
                dorosłych osobników, nimf oraz jaj, aby zminimalizować ryzyko
                ponownego pojawienia się owadów.
              </p>

              <p>
                Jeśli zauważyłeś charakterystyczne ślady po ukąszeniach,
                niewielkie plamki krwi na pościeli lub inne oznaki obecności
                pluskiew, nie warto zwlekać. Im szybciej zostanie wykonana
                profesjonalna dezynsekcja, tym łatwiej opanować infestację i
                ograniczyć jej dalsze rozprzestrzenianie.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/ddd.png"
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