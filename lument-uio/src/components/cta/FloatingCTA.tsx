import { WHATSAPP_URL } from "../../constants/contact";

export const FloatingCTA = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 rounded-xl border border-white/25 bg-black/90 px-5 py-3 text-sm font-medium text-white shadow-[0_10px_24px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-300 hover:scale-105 hover:border-cyan-300/60 hover:shadow-[0_0_24px_rgba(34,211,238,0.55)]"
    >
      💬 Cotizar
    </a>
  );
};