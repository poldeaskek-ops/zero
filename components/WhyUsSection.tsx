"use client";

import { CheckCircle } from "lucide-react";

export default function WhyUsSection() {
  const items = [
    {
      title: "Skuteczność bez kompromisów",
      desc: "Stosujemy sprawdzone metody dezynsekcji i dezynfekcji, które działają szybko i długofalowo — bez półśrodków.",
    },
    {
      title: "Bezpieczeństwo domowników",
      desc: "Każdy zabieg jest wykonywany z zachowaniem pełnych procedur bezpieczeństwa dla ludzi, dzieci i zwierząt.",
    },
    {
      title: "Szybka realizacja",
      desc: "Działamy sprawnie — często jesteśmy w stanie wykonać usługę jeszcze tego samego lub następnego dnia.",
    },
  ];

  return (
    <section className="bg-zinc-50 py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200">
            Nasze atuty
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Co nas wyróżnia
          </h2>

          <p className="mt-4 text-sm leading-6 text-zinc-600">
            Łączymy skuteczność, bezpieczeństwo i szybkie działanie — bez zbędnych komplikacji.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* ICON */}
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white">
                <CheckCircle size={18} />
              </div>

              {/* TITLE */}
              <h3 className="text-lg font-semibold text-zinc-900">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {item.desc}
              </p>

              {/* HOVER RING EFFECT */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-zinc-300 transition" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}