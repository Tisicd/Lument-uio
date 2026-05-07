import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "../constants/contact";

// IMPORTA tus imágenes
import marcasImg from "../assets/services/brands.jpg";
import modelosImg from "../assets/services/models.jpg";
import artistasImg from "../assets/services/artists.jpg";
import videoImg from "../assets/services/video.jpg";
import disenoImg from "../assets/services/design.jpg";

const services = [
  {
    title: "Fotografia para marcas",
    description:
      "Imagen comercial con direccion visual enfocada en identidad, producto y conversion.",
    from: "Desde $XX",
    image: marcasImg,
    position: "50% 40%",
  },
  {
    title: "Sesiones de fotos para modelos",
    description:
      "Contenido editorial para books profesionales y presencia de alto impacto.",
    from: "Desde $XX",
    image: modelosImg,
    position: "50% 30%",
  },
  {
    title: "Sesiones de fotos para artistas",
    description:
      "Conceptos visuales autenticos para lanzamientos, prensa y redes sociales.",
    from: "Desde $XX",
    image: artistasImg,
    position: "50% 10%",
  },
  {
    title: "Produccion audiovisual",
    description:
      "Videos estrategicos para campanas, branding y storytelling multiplataforma.",
    from: "Desde $XX",
    image: videoImg,
    position: "50% 90%",
  },
  {
    title: "Diseno grafico",
    description:
      "Piezas visuales premium alineadas a tu narrativa, audiencia y posicionamiento.",
    from: "Desde $XX",
    image: disenoImg,
    position: "50% 10%",
  },
];

export const Services = () => {
  return (
    <section className="relative bg-white py-20">
      <div className="vignette-light" />

      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.22em] text-black/60">
          Servicios
        </p>

        <h2 className="mt-3 font-serif text-3xl text-black md:text-4xl">
          Soluciones visuales a medida
        </h2>

        {/* Grid de servicios */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)]"
            >
              {/* Imagen */}
              <div className="h-36 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  style={{ objectPosition: service.position }}
                />
              </div>

              {/* Contenido */}
              <div className="flex flex-col flex-grow p-6">
                <h3 className="font-serif text-xl text-black">
                  {service.title}
                </h3>

                <p className="mt-3 flex-grow text-sm leading-relaxed text-black/70">
                  {service.description}
                </p>

                <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-black/80">
                  {service.from}
                </p>

              </div>
            </article>
          ))}
        </div>

        {/* Botón premium */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/servicios"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-black/20 px-7 py-3 text-sm font-medium tracking-wide text-black transition duration-300 hover:border-black hover:bg-black hover:text-white"
          >
            <span className="relative z-10">Ver todos los detalles</span>

            {/* Línea animada */}
            <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-black transition-all duration-300 group-hover:w-full group-hover:bg-white" />
          </Link>
        </div>
      </div>
    </section>
  );
};