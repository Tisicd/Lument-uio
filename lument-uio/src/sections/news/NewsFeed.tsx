import { newsItems } from "../../data/news";

export const NewsFeed = () => {
  return (
    <section className="relative overflow-hidden bg-black pb-24 pt-32 text-white">

      {/* vignette */}
      <div className="vignette-dark" />

      {/* ambient glow */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">

        {/* Header */}
        <div className="mb-16 max-w-3xl">

          <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/60">
            LUMENT NEWS
          </p>

          <h1 className="mt-4 font-serif text-4xl md:text-6xl">
            Noticias y producciones
          </h1>

          <p className="mt-6 text-sm leading-relaxed text-white/65 md:text-base">
            Cobertura de proyectos, producciones audiovisuales,
            colaboraciones artísticas y eventos desarrollados por LUMENT
            dentro de la escena creativa ecuatoriana.
          </p>

        </div>

        {/* News */}
        <div className="space-y-24">

          {newsItems.map((item, index) => (
            <article
              key={item.id}
              className="
                grid
                items-center
                gap-10
                lg:grid-cols-2
              "
            >

              {/* Media */}
              <div
                className={`
                  ${index % 2 !== 0 ? "lg:order-2" : ""}
                `}
              >

                <div
                  className="
                    overflow-hidden
                    rounded-[30px]
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-sm
                  "
                >

                  {/* Imagen */}
                  {item.image && (
                    <div className="relative aspect-[16/10] overflow-hidden">

                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="
                          h-full
                          w-full
                          object-cover
                          transition
                          duration-700
                          hover:scale-[1.03]
                        "
                        style={{
                          objectPosition: item.position || "center",
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    </div>
                  )}

                </div>

              </div>

              {/* Content */}
              <div
                className={`
                  ${index % 2 !== 0 ? "lg:order-1" : ""}
                `}
              >

                <p className="text-xs uppercase tracking-[0.22em] text-cyan-300/60">
                  {item.category}
                </p>

                <p className="mt-4 text-xs uppercase tracking-[0.18em] text-white/40">
                  {new Date(item.date).toLocaleDateString("es-EC", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>

                <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
                  {item.title}
                </h2>

                <p className="mt-6 text-base leading-relaxed text-white/72">
                  {item.description}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-white/58 md:text-base">
                  {item.fullDescription}
                </p>

              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
};