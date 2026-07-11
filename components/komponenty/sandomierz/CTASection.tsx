export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* CTA */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
            Skuteczne usuwanie pluskiew w Sandomierzu
          </h2>

          <p className="mt-5 text-zinc-600 leading-relaxed">
            Nawet niewielka liczba pluskiew może w krótkim czasie doprowadzić do poważnej infestacji. Im wcześniej podejmiesz działania, tym łatwiej i szybciej można całkowicie pozbyć się problemu.
          </p>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Świadczymy profesjonalne usługi zwalczania pluskiew z wykorzystaniem nowoczesnych metod opryskowych oraz zamgławiania ULV. Stawiamy na skuteczność, bezpieczeństwo i możliwie najszybszy termin realizacji, często jeszcze tego samego dnia.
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