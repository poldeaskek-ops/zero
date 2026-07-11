import Link from "next/link";

export default function Footer() {
  const cities = [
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

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/ą/g, "a")
      .replace(/ć/g, "c")
      .replace(/ę/g, "e")
      .replace(/ł/g, "l")
      .replace(/ń/g, "n")
      .replace(/ó/g, "o")
      .replace(/ś/g, "s")
      .replace(/ż/g, "z")
      .replace(/ź/g, "z");

  return (
    <footer className="bg-zinc-950 text-zinc-400 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* GRID 4 SEKCJE */}
        <div className="grid gap-10 md:grid-cols-4">

          {/* 1. FIRMA */}
          <div>
            <h3 className="text-white text-xl font-bold">
              DDD Profesjonalnie
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Skuteczna dezynsekcja, dezynfekcja i deratyzacja dla domów,
              mieszkań i firm. Działamy szybko, dyskretnie i skutecznie.
            </p>

            <div className="mt-6 text-sm">
              <p className="text-zinc-500">Czynne</p>
              <p className="text-zinc-300 font-medium">24/7 – interwencje awaryjne</p>
            </div>
          </div>

          {/* 2. DANE KONTAKTOWE / ADRES */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">
              Dane kontaktowe
            </h4>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-zinc-500">Adres</p>
                <p className="text-zinc-300">
                  ul. Techniczna 12<br />
                  37-450 Stalowa Wola
                </p>
              </div>

              <div>
                <p className="text-zinc-500">Telefon</p>
                <a
                  href="tel:+48512839204"
                  className="text-blue-400 hover:text-blue-300 font-semibold"
                >
                  +48 512 839 204
                </a>
              </div>

              <div>
                <p className="text-zinc-500">E-mail</p>
                <a
                  href="mailto:kontakt@zeropluskiew.pl"
                  className="text-blue-400 hover:text-blue-300"
                >
                  kontakt@ddd-profesjonalnie.pl
                </a>
              </div>
            </div>
          </div>

          {/* 3. MIASTA (KLIKALNE) */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">
              Działamy w miastach
            </h4>

            <div className="flex flex-wrap gap-2 text-sm">
              {cities.map((city) => (
                <Link
                  key={city.name}
                  href={`/pluskwy/${city.slug}`}
                  className="px-2 py-1 rounded-md bg-zinc-900 hover:bg-zinc-800 hover:text-white transition"
                >
                  {city.name}
                </Link>
              ))}
            </div>

            <p className="mt-5 text-xs text-zinc-500">
              oraz w okolicznych miejscowościach
            </p>
          </div>

          {/* 4. CTA */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">
              Szybka interwencja
            </h4>

            <p className="text-sm leading-relaxed">
              Zadzwoń i zamów usługę. Reakcja nawet tego samego dnia – bez zbędnego czekania.
            </p>

            <a
              href="tel:+48512839204"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Zadzwoń teraz
            </a>

            <p className="mt-4 text-xs text-zinc-500">
              Darmowa wycena telefoniczna
            </p>
          </div>
        </div>

        {/* divider */}
        <div className="h-px bg-zinc-800 my-10" />

        {/* bottom */}
        <div className="flex flex-col md:flex-row justify-between gap-4 text-xs text-zinc-600">
          <p>© 2026 DDD Profesjonalnie. Wszelkie prawa zastrzeżone.</p>
          <p>Dezynsekcja • Dezynfekcja • Pluskwy</p>
        </div>
      </div>
    </footer>
  );
}