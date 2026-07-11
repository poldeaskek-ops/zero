export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* CTA */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
            Potrzebujesz pomocy z usunięciem pluskiew?
          </h2>

          <p className="mt-5 text-zinc-600 leading-relaxed">
            Obecność pluskiew w domu lub mieszkaniu może bardzo szybko stać się poważnym problemem. Owady błyskawicznie się rozprzestrzeniają, dlatego szybka reakcja zwiększa szansę na skuteczne pozbycie się infestacji.
          </p>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Świadczymy profesjonalne usługi zwalczania pluskiew na terenie Leżajska i okolic. Stosujemy sprawdzone metody, w tym opryski oraz zamgławianie ULV, dobierając technikę do skali problemu. Zapewniamy sprawną realizację i skuteczne działanie.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+48XXXXXXXXX"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-6 py-3 text-white font-semibold hover:bg-zinc-800 transition shadow-lg shadow-zinc-900/20"
            >
              📞 Zamów szybką pomoc
            </a>

            <a
              href="#kontakt"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-300 px-6 py-3 text-zinc-900 font-semibold hover:bg-zinc-100 transition"
            >
              📩 Zapytaj o wycenę
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}