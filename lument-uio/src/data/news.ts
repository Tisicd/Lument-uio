export interface NewsItem {
  id: string;
  category: string;
  title: string;
  description: string;
  fullDescription: string;

  image?: string;
  position?: string;

  date: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "dis-pater-prime-de-primes",
    category: "Music / Visual Production",

    title: "DIS PATER presenta PRIME DE PRIMES junto a LUMENT",

    description:
      "LUMENT participó en la cobertura visual y sesión fotográfica del lanzamiento de PRIME DE PRIMES, el primer álbum del artista ecuatoriano DIS PATER.",

    fullDescription:
      "Con tan solo 17 años, el artista ecuatoriano DIS PATER presentó PRIME DE PRIMES, un proyecto musical compuesto por 7 temas que exploran una identidad artística introspectiva, emocional y experimental dentro de la escena trap ecuatoriana. LUMENT participó en la documentación visual del proyecto mediante sesiones fotográficas y cobertura audiovisual enfocada en transmitir la narrativa conceptual del álbum. La producción buscó reforzar el vínculo entre estética, música y dirección visual dentro de una nueva generación de artistas emergentes en Ecuador.",

    image: "/news/dis-pater.jpg",

    position: "50% 20%",

    date: "2026-05-08",
    
  },

  {
    id: "casa-latina-dj-lexxo",

    category: "Events / Nightlife",

    title: "LUMENT documenta la experiencia CASA LATINA junto a DJ LEXXO",

    description:
      "Cobertura audiovisual completa del DJ set de LEXXO en CLUB LA DIABLA, enfocada en la escena trap ecuatoriana y argentina.",

    fullDescription:
      "LUMENT participó como colaborador principal en la producción visual de CASA LATINA, una experiencia enfocada en la cultura trap y nightlife dentro de Quito. El evento contó con un DJ set exclusivo de LEXXO y fue realizado en CLUB LA DIABLA. La cobertura incluyó grabación audiovisual, documentación del ambiente, contenido para redes sociales y producción de piezas visuales enfocadas en transmitir la energía de la escena urbana ecuatoriana. El proyecto también contó con colaboraciones junto a artistas y creativos locales vinculados al movimiento musical emergente.",

    image: "/news/casa-latina.jpg",

    position: "50% 20%",

    date: "2026-05-08",
  },

  {
    id: "arrecho-event-production",

    category: "Brands / Event Production",

    title: "LUMENT participa en la producción visual del evento ARRECHO",

    description:
      "Producción audiovisual, documentación fotográfica y cobertura del evento oficial de ARRECHO junto a creadores e invitados de la escena digital ecuatoriana.",

    fullDescription:
      "LUMENT formó parte de la producción y documentación visual del evento oficial de ARRECHO, la marca de aguardiente ecuatoriana impulsada junto al creador de contenido Rey Julien. El proyecto reunió invitados, figuras de redes sociales y personalidades del entretenimiento digital ecuatoriano, incluyendo colaboraciones con creadores como Waldoking. El equipo participó en cobertura fotográfica, producción audiovisual, gestión visual del evento y soporte técnico para tarimas, iluminación y documentación general del ambiente. La producción estuvo enfocada en crear una experiencia cultural y visual alineada al posicionamiento moderno de la marca.",

    image: "/news/arrecho-event.jpg",

    position: "50% 20%",

    date: "2026-05-08",
    
  },
];