import Image from "next/image";

export default function ImageRow() {
  const images = [
    "/images/ddd.png",
    "/images/ddd2.png",
    "/images/pluskwy_rzeszów.png",
  ];

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {images.map((src, i) => (
            <div
              key={i}
              className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-md"
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}