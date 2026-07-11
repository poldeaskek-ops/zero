export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* CTA */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
            Zauważyłeś pluskwy w domu?
          </h2>

          <p className="mt-5 text-zinc-600 leading-relaxed">
            Obecność pluskiew to problem, który może bardzo szybko się nasilić. Szkodniki te błyskawicznie się rozprzestrzeniają, dlatego szybka reakcja znacząco zwiększa skuteczność zwalczania.
          </p>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Świadczymy profesjonalne usługi usuwania pluskiew na terenie Biłgoraja i okolic, wykorzystując sprawdzone metody opryskowe oraz zamgławianie ULV. Działamy sprawnie i efektywnie — często jesteśmy w stanie podjąć interwencję nawet w dniu zgłoszenia.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+48XXXXXXXXX"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-6 py-3 text-white font-semibold hover:bg-zinc-800 transition shadow-lg shadow-zinc-900/20"
            >
              📞 Szybka interwencja
            </a>

            <a
              href="#kontakt"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-300 px-6 py-3 text-zinc-900 font-semibold hover:bg-zinc-100 transition"
            >
              📩 Bezpłatna konsultacja
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}