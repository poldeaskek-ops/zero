import Link from "next/link";
import {
  Bug,
  ShieldCheck,
  SprayCan,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Usuwanie pluskiew",
      description:
        "Skuteczna likwidacja pluskiew w mieszkaniach, domach, hotelach i apartamentach.",
      icon: Bug,
      href: "uslugi/pluskwy",
    },
    {
      title: "Prusaki i karaluchy",
      description:
        "Profesjonalne zwalczanie prusaków i karaluchów w lokalach mieszkalnych i gastronomicznych.",
      icon: ShieldCheck,
      href: "uslugi/prusaki",
    },
    {
      title: "Dezynsekcja",
      description:
        "Usuwanie owadów biegających i latających – pluskwy, prusaki, mrówki i inne.",
      icon: SprayCan,
      href: "uslugi/pluskwy",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADER */}
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold text-zinc-900">
            Nasze usługi DDD
          </h2>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            Oferujemy skuteczne zwalczanie szkodników w mieszkaniach, domach i obiektach użytkowych.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-semibold text-zinc-900 group-hover:text-blue-600">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm text-zinc-600">
                  {service.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-blue-600">
                  Zobacz szczegóły
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}