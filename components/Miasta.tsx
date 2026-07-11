import Link from "next/link";

const linkedCities = [
  { name: "Rzeszów", slug: "rzeszow" },
  { name: "Stalowa Wola", slug: "stalowawola" },
  { name: "Sandomierz", slug: "sandomierz" },
  { name: "Lublin", slug: "lublin" },
  { name: "Kraśnik", slug: "krasnik" },
  { name: "Ostrowiec Świętokrzyski", slug: "ostrowiecswietokrzyski" },
  { name: "Biłgoraj", slug: "bilgoraj" },
  { name: "Tarnobrzeg", slug: "tarnobrzeg" },
  { name: "Leżajsk", slug: "lezajsk" },
  { name: "Nisko", slug: "nisko" },
];

const otherCities = [
  "Łańcut",
  "Przeworsk",
  "Kolbuszowa",
  "Nowa Dęba",
  "Rudnik nad Sanem",
  "Janów Lubelski",
  "Staszów",
  "Opatów",
  "Mielec",
  "Dębica",
  "Lubartów",
  "Świdnik",
  "Puławy",
  "Zamość",
  "Lubaczów",
  "Jarosław",
  "Ustrzyki Dolne",
  "Sanok",
  "Brzozów",
  "Strzyżów",
];

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/ą/g, "a")
    .replace(/ć/g, "c")
    .replace(/ę/g, "e")
    .replace(/ł/g, "l")
    .replace(/ń/g, "n")
    .replace(/ó/g, "o")
    .replace(/ś/g, "s")
    .replace(/ż/g, "z")
    .replace(/ź/g, "z")
    .replace(/\s+/g, "-");

export default function Pluskwy() {
  return (
    <section className="relative overflow-hidden bg-white py-0">
      {/* tło */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.05),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-3xl bg-zinc-950 px-6 py-10 shadow-2xl lg:px-14">

          {/* HEADER */}
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-white">
              Usuwamy pluskwy w Stalowej Woli i okolicach
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-zinc-400">
              Świadczymy usługi dezynsekcji, deratyzacji i dezynfekcji na terenie
              Podkarpacia, Lubelszczyzny i Świętokrzyskiego.
            </p>
          </div>

          {/* GŁÓWNE MIASTA */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {linkedCities.map((city) => (
              <Link
                key={city.slug}
                href={`/pluskwy/${city.slug}`}
                className="group rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 text-sm text-zinc-200 transition hover:border-yellow-400/50 hover:bg-zinc-900"
              >
                <span className="flex items-center justify-between">
                  {city.name}
                  <span className="text-yellow-400 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>

          {/* INNE MIASTA */}
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-yellow-400">
              Działamy również w wielu innych miejscowościach
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {otherCities.map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-xs text-zinc-300"
                >
                  {city}
                </span>
              ))}
            </div>

            <p className="mt-5 text-center text-sm text-zinc-500">
              Nie widzisz swojej miejscowości? Skontaktuj się — dojeżdżamy szerzej.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}