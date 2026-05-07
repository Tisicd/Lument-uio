export interface PortfolioItem {
  id: string;
  type: "youtube" | "tiktok";
  videoId: string;
  title: string;
  description: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "fashion-film-youtube",
    type: "youtube",
    videoId: "DyBWm1-2K9Q",
    title: "Fashion Film Editorial",
    description:
      "Pieza cinematografica centrada en movimiento, textura y direccion de arte para marca premium.",
  },
  {
    id: "social-cut-tiktok",
    type: "tiktok",
    videoId: "7544174833144188216",
    title: "Social Cut Vertical",
    description:
      "Formato vertical orientado a retencion y conversion con ritmo visual y hook en primeros segundos.",
  },
];
