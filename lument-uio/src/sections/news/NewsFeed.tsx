import { newsItems } from "../../data/news";

export const NewsFeed = () => {
  return (
    <section className="relative bg-black text-black pb-20 pt-28">
      <div className="vignette-dark" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-white/60">LUMENT news</p>
          <h1 className="mt-3 font-serif text-3xl text-white md:text-4xl">Noticias y novedades</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
            Actualizaciones breves sobre produccion, procesos creativos y piezas recientes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.12)]"
            >
              <div className="aspect-[16/10] bg-black/5">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="space-y-3 p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-black/45">
                  {new Date(item.date).toLocaleDateString("es-CO", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
                <h2 className="font-serif text-xl leading-snug text-black">{item.title}</h2>
                <p className="text-sm leading-relaxed text-black/75">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
