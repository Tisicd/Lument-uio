import { Header } from "../components/layout/Header";
import { Footer } from "../sections/Footer";
import { WHATSAPP_URL } from "../constants/contact";

import videoImg from "../assets/services/video.jpg";
import modelosImg from "../assets/services/models.jpg";
import artistasImg from "../assets/services/artists.jpg";
import disenoImg from "../assets/services/design.jpg";

const categories = [
  {
    title: "Producción audiovisual",
    description:
      "Contenido visual de alto impacto para artistas, marcas y plataformas digitales.",

    image: videoImg,
    position: "50% 70%",

    services: [
      {
        name: "Videos musicales",
        price: "Desde $200",
      },
      {
        name: "Producción para marcas",
        price: "Desde $130",
      },
      {
        name: "Reels / TikTok",
        price: "Desde $130",
      },
      {
        name: "Podcasts y multicámara",
        price: "Personalizado",
      },
    ],
  },

  {
    title: "Fotografía",
    description:
      "Producción editorial y comercial para artistas, modelos y negocios.",

    image: modelosImg,
    position: "50% 30%",

    services: [
      {
        name: "Fotografía para marcas",
        price: "Desde $50",
      },
      {
        name: "Sesiones para modelos",
        price: "Desde $50",
      },
      {
        name: "Sesiones para artistas",
        price: "Desde $60",
      },
    ],
  },

  {
    title: "Dirección creativa",
    description:
      "Conceptualización visual, dirección escénica y producción cultural.",

    image: artistasImg,
    position: "50% 15%",

    services: [
      {
        name: "Dirección escénica",
        price: "Desde $50",
      },
      {
        name: "Producción cultural",
        price: "Desde $300",
      },
      {
        name: "Eventos privados",
        price: "Personalizado",
      },
    ],
  },

  {
    title: "Diseño & Web",
    description:
      "Branding, diseño gráfico y experiencias digitales modernas.",

    image: disenoImg,
    position: "50% 10%",

    services: [
      {
        name: "Diseño gráfico",
        price: "Desde $50",
      },
      {
        name: "Branding visual",
        price: "Personalizado",
      },
      {
        name: "Páginas web",
        price: "Desde $50",
      },
    ],
  },
];

export const Servicios = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-black">

      <div className="vignette-light" />

      <Header />

      {/* HERO */}
      <section className="relative px-6 pb-24 pt-36">

        <div className="mx-auto max-w-6xl">

          <p className="text-xs uppercase tracking-[0.24em] text-black/50">
            Servicios
          </p>

          <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Producción visual diseñada para generar impacto real
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-black/65 md:text-base">
            Creamos experiencias audiovisuales, dirección creativa y contenido
            visual premium para artistas, negocios y proyectos culturales.
          </p>

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 pb-24">

        <div className="mx-auto flex max-w-6xl flex-col gap-16">

          {categories.map((category, index) => (
            <article
              key={category.title}
              className={`grid items-center gap-10 lg:grid-cols-2 ${
                index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >

              {/* IMAGE */}
              <div className="group relative overflow-hidden rounded-[32px]">

                <img
                  src={category.image}
                  alt={category.title}
                  className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
                  style={{ objectPosition: category.position }}
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                {/* glow */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute bottom-0 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl" />
                </div>

                {/* text */}
                <div className="absolute bottom-0 left-0 p-8 text-white">

                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                    LUMENT
                  </p>

                  <h2 className="mt-3 font-serif text-3xl md:text-4xl">
                    {category.title}
                  </h2>

                </div>

              </div>

              {/* CONTENT */}
              <div>

                <p className="text-sm leading-relaxed text-black/70 md:text-base">
                  {category.description}
                </p>

                {/* services */}
                <div className="mt-8 flex flex-col gap-4">

                  {category.services.map((service) => (
                    <div
                      key={service.name}
                      className="flex items-center justify-between rounded-2xl border border-black/10 bg-black/[0.02] px-5 py-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]"
                    >

                      <span className="text-sm text-black/80 md:text-base">
                        {service.name}
                      </span>

                      <span className="text-sm font-medium text-black">
                        {service.price}
                      </span>

                    </div>
                  ))}

                </div>

                {/* CTA */}
                <div className="mt-8">

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-2xl border border-black/15 px-6 py-3 text-sm font-medium transition duration-300 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.18)]"
                  >
                    Cotizar proyecto
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>
      </section>

      <Footer />

    </main>
  );
};