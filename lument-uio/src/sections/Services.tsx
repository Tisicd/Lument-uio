import { Link } from "react-router-dom";

import videoImg from "../assets/services/video.jpg";
import modelosImg from "../assets/services/models.jpg";
import artistasImg from "../assets/services/artists.jpg";
import disenoImg from "../assets/services/design.jpg";

const categories = [
  {
    title: "Producción audiovisual",
    description:
      "Videos musicales, reels, podcasts y contenido visual para marcas y artistas.",
    services: [
      "Videos musicales",
      "Reels / TikTok",
      "Producción para marcas",
      "Podcasts",
      "Multicámara",
    ],
    image: videoImg,
    position: "50% 65%",
  },

  {
    title: "Fotografía",
    description:
      "Contenido editorial y comercial para modelos, artistas y marcas.",
    services: [
      "Fotografía para marcas",
      "Sesiones para modelos",
      "Sesiones para artistas",
    ],
    image: modelosImg,
    position: "50% 30%",
  },

  {
    title: "Dirección creativa",
    description:
      "Narrativa visual, conceptualización y producción cultural para proyectos escénicos.",
    services: [
      "Dirección escénica",
      "Producción cultural",
      "Conceptualización visual",
    ],
    image: artistasImg,
    position: "50% 20%",
  },

  {
    title: "Diseño & Web",
    description:
      "Branding, diseño gráfico y experiencias digitales modernas para negocios y artistas.",
    services: [
      "Diseño gráfico",
      "Branding",
      "Páginas web",
    ],
    image: disenoImg,
    position: "50% 10%",
  },
];

export const Services = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      
      {/* vignette */}
      <div className="vignette-light" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">

        {/* heading */}
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.24em] text-black/50">
            Servicios
          </p>

          <h2 className="mt-3 font-serif text-3xl text-black md:text-5xl">
            Ecosistema creativo para marcas, artistas y experiencias visuales
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-black/65 md:text-base">
            Producción audiovisual, fotografía, dirección creativa y soluciones
            digitales construidas para generar impacto visual real.
          </p>
        </div>

        {/* grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">

          {categories.map((category) => (
            <article
              key={category.title}
              className="group relative overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_60px_rgba(0,0,0,0.12)]"
            >

              {/* image */}
              <div className="relative h-[320px] overflow-hidden">

                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  style={{ objectPosition: category.position }}
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* glow */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute -bottom-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl" />
                </div>

                {/* content */}
                <div className="absolute bottom-0 left-0 p-6 text-white">

                  <h3 className="font-serif text-2xl md:text-3xl">
                    {category.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
                    {category.description}
                  </p>

                </div>
              </div>

              {/* services */}
              <div className="p-6">

                <div className="flex flex-wrap gap-2">

                  {category.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-xs tracking-wide text-black/70"
                    >
                      {service}
                    </span>
                  ))}

                </div>

              </div>

            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex justify-center">

          <Link
            to="/servicios"
            className="group relative overflow-hidden rounded-2xl border border-black/15 px-8 py-4 text-sm font-medium tracking-wide text-black transition duration-300 hover:border-black hover:bg-black hover:text-white"
          >
            <span className="relative z-10">
              Explorar servicios
            </span>

            <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-black transition-all duration-500 group-hover:w-full group-hover:bg-white" />
          </Link>

        </div>

      </div>
    </section>
  );
};