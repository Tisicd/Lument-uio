export interface NewsItem {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "luxury-editorial-campaign",
    title: "Campaña editorial para marca de lujo",
    description:
      "Desarrollamos una narrativa visual minimalista para una colección de temporada con enfoque premium.",
    image: "/hero-poster.jpg",
    date: "2026-04-18",
  },
  {
    id: "emerging-artist-direction",
    title: "Dirección creativa para artista emergente",
    description:
      "Creamos piezas de alto impacto para lanzamiento digital con estética nocturna y ritmo cinematográfico.",
    image: "/hero-poster.jpg",
    date: "2026-04-10",
  },
  {
    id: "urban-texture-moodboard",
    title: "Moodboard de visuales urbanos",
    description:
      "Definimos paleta, textura y lenguaje visual para preproducción de contenidos de marca.",
    image: "/hero-poster.jpg",
    date: "2026-04-01",
  },
  {
    id: "premium-model-session",
    title: "Sesión premium para portfolio de modelo",
    description:
      "Producción enfocada en detalle, estilismo y dirección de poses para posicionamiento profesional.",
    image: "/hero-poster.jpg",
    date: "2026-03-25",
  },
  {
    id: "commercial-reel-post",
    title: "Nuevo reel comercial publicado",
    description:
      "Presentamos un reel corto orientado a conversiones para campañas de social media y paid ads.",
    image: "/hero-poster.jpg",
    date: "2026-03-16",
  },
  {
    id: "behind-the-scenes-release",
    title: "Behind the scenes de producción",
    description:
      "Compartimos proceso creativo y decisiones de set para mostrar transparencia y calidad de ejecución.",
    image: "/hero-poster.jpg",
    date: "2026-03-08",
  },
];
