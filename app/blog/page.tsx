import Link from "next/link";

const articles = [
  {
    title: "Jak skutecznie pozbyć się pluskiew?",
    description:
      "Pluskwy domowe to trudny przeciwnik. Sprawdź jak wygląda profesjonalne zwalczanie pluskiew oraz jakie metody stosują firmy DDD.",
    slug: "jak-pozbyc-sie-pluskiew",
  },
  {
    title: "Usuwanie karaluchów i prusaków krok po kroku",
    description:
      "Dowiedz się skąd biorą się karaluchy, jak je rozpoznać oraz dlaczego domowe sposoby często nie wystarczają.",
    slug: "usuwanie-karaluchow",
  },
  {
    title: "Dezynsekcja domu - kiedy warto ją wykonać?",
    description:
      "Profesjonalna dezynsekcja pomaga skutecznie pozbyć się owadów takich jak mrówki, mole, osy czy pluskwy.",
    slug: "dezynsekcja-w-domu",
  },
  {
    title: "Deratyzacja - skuteczne zwalczanie myszy i szczurów",
    description:
      "Gryzonie mogą powodować szkody i zagrożenie sanitarne. Sprawdź jak wygląda profesjonalna deratyzacja.",
    slug: "deratyzacja",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <h1 className="text-4xl font-bold mb-12">
          Blog DDD - dezynsekcja, deratyzacja i dezynfekcja
        </h1>

        <div className="grid gap-8 md:grid-cols-2">

          {articles.map((article) => (
            <article
              key={article.slug}
              className="rounded-2xl border p-6 shadow-sm"
            >
              <h2 className="text-2xl font-semibold mb-4">
                {article.title}
              </h2>

              <p className="text-gray-600 mb-6">
                {article.description}
              </p>

              <Link
                href={`/blog/${article.slug}`}
                className="inline-flex rounded-lg bg-black px-5 py-3 text-white hover:bg-gray-800"
              >
                Czytaj więcej
              </Link>

            </article>
          ))}

        </div>

      </div>
    </main>
  );
}