export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* CTA */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
            Skuteczne usuwanie pluskiew w Tarnobrzegu
          </h2>

          <p className="mt-5 text-zinc-600 leading-relaxed">
            Zauważyłeś ślady obecności pluskiew w swoim domu lub mieszkaniu? Nie warto czekać, ponieważ szkodniki bardzo szybko zwiększają swoją liczebność i przenoszą się do kolejnych pomieszczeń.
          </p>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Wykonujemy profesjonalne zwalczanie pluskiew na terenie Tarnobrzega, wykorzystując sprawdzone metody opryskowe oraz zamgławianie ULV. Dobieramy odpowiednią technikę do skali problemu i zapewniamy sprawną realizację usługi.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+48XXXXXXXXX"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-6 py-3 text-white font-semibold hover:bg-zinc-800 transition shadow-lg shadow-zinc-900/20"
            >
              📞 Umów szybką wizytę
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