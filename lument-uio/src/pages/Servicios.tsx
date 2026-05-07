import { Header } from "../components/layout/Header";
import { WHATSAPP_URL } from "../constants/contact";
import { Footer } from "../sections/Footer";

// imágenes (reutiliza las del home)
import marcasImg from "../assets/services/brands.jpg";
import modelosImg from "../assets/services/models.jpg";
import artistasImg from "../assets/services/artists.jpg";
import videoImg from "../assets/services/video.jpg";
import disenoImg from "../assets/services/design.jpg";

const services = [
  {
    title: "Fotografia para marcas",
    description:
      "Producción visual estratégica para marcas que buscan destacar en mercados competitivos. Trabajamos dirección creativa, styling y ejecución enfocada en identidad, posicionamiento y conversión real.",
    priceHint: "Desde $XX",
    image: marcasImg,
    position: "50% 40%",
  },
  {
    title: "Sesiones para modelos y agencias",
    description:
      "Producción editorial para modelos independientes y agencias. Creamos material profesional para books, castings y presencia digital con estética de alto impacto y estándares de industria.",
    priceHint: "Desde $XX",
    image: modelosImg,
    position: "50% 30%",
  },
  {
    title: "Sesiones para artistas",
    description:
      "Desarrollo visual para artistas emergentes y profesionales. Apoyo en concepto, locaciones y ejecución para prensa, lanzamientos y construcción de identidad artística sólida.",
    priceHint: "Desde $XX",
    image: artistasImg,
    position: "50% 10%",
  },
  {
    title: "Produccion audiovisual",
    description:
      "Producción de video integral con equipo técnico, dirección creativa y gestión de locaciones. Ideal para campañas, contenido digital y storytelling que conecta con audiencias reales.",
    priceHint: "Personalizado",
    image: videoImg,
    position: "50% 90%",
  },
  {
    title: "Diseno grafico",
    description:
      "Desarrollo visual para marcas, artistas y negocios. Diseñamos piezas alineadas a estrategia, narrativa y expansión comercial, combinando estética premium con funcionalidad real.",
    priceHint: "Desde $XX",
    image: disenoImg,
    position: "50% 10%",
  },
];

export const Servicios = () => {
  return (
    <main className="relative min-h-screen bg-white text-black">
      <div className="vignette-light" />
      <Header />

      <section className="px-6 pb-20 pt-36">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.22em] text-black/60">
            LUMENT
          </p>

          <h1 className="mt-3 font-serif text-3xl md:text-5xl">
            Servicios y Paquetes
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-black/70 md:text-base">
            Soluciones visuales diseñadas para marcas, agencias y talento que buscan
            destacar, escalar su presencia y conectar con audiencias de forma
            estratégica.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)]"
              >
                {/* Imagen más protagonista */}
                <div className="h-52 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    style={{ objectPosition: service.position }}
                  />
                </div>

                {/* Contenido */}
                <div className="flex flex-col flex-grow p-6">
                  <h2 className="font-serif text-2xl text-black">
                    {service.title}
                  </h2>

                  <p className="mt-3 flex-grow text-sm leading-relaxed text-black/70">
                    {service.description}
                  </p>

                  <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-black/80">
                    {service.priceHint}
                  </p>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center rounded-xl border border-black/15 px-5 py-2.5 text-sm font-medium text-black transition hover:border-cyan-400/50 hover:shadow-[0_0_24px_rgba(34,211,238,0.3)]"
                  >
                    Cotizar proyecto
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};