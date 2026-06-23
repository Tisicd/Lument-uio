    import { teamMembers } from "../data/team";

    export const Team = () => {
      return (
        <section
          id="nosotros"
          className="relative overflow-hidden bg-black py-24"
        >

          {/* vignette */}  
          <div className="vignette-dark" />

          <div className="relative z-10 mx-auto max-w-6xl px-6">

            {/* Header */}
            <div className="mb-10 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Creative collective
              </p>

              <h2 className="mt-3 font-serif text-3xl text-white md:text-5xl">
                Nuestro equipo
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-base">
                Dirección creativa, producción visual y desarrollo artístico
                detrás del ecosistema LUMENT.
              </p>

              <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-white/35">
                Web platform & digital systems by{" "}
                <span className="text-cyan-300/70">TZIWU.</span>
              </p>
            </div>

            {/* Cards */}
            <div className="no-scrollbar -mx-2 flex justify-center gap-6 overflow-x-auto px-2 pb-4">

              {teamMembers.map((member) => (
                <article
                  key={member.id}
                  className="group relative min-w-[300px] max-w-[300px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_35px_rgba(34,211,238,0.12)]"
                >

                  {/* image */}
                  <div className="relative aspect-[4/5] overflow-hidden">

                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    {/* overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                  </div>

                  {/* content */}
                  <div className="absolute bottom-0 z-10 p-6">

                    <p className="text-xs uppercase tracking-[0.18em] text-cyan-300/70">
                      {member.role}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl text-white">
                      {member.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {member.description}
                    </p>

                  </div>

                </article>
              ))}

            </div>
          </div>
        </section>
      );
    };