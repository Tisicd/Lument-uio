import { WHATSAPP_URL } from "../constants/contact";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { SiThreads } from "react-icons/si";

export const Footer = () => {
  return (
    <footer className="bg-black py-16 text-center text-white">
      {/* Marca principal */}
      <h2 className="font-serif text-2xl tracking-widest">LUMENT</h2>

      <p className="mt-4 text-sm text-gray-400">
        Producción audiovisual premium
      </p>

      {/* CTA */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-xl border border-white/20 px-6 py-3 transition hover:bg-white hover:text-black"
      >
        Contactar
      </a>

      {/* Redes sociales */}
      <div className="mt-8 flex justify-center gap-6 text-xl">
        <a href="https://www.instagram.com/lument.uio" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white">
          <FaInstagram />
        </a>
        <a href="https://www.tiktok.com/@lument.uio" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white">
          <FaTiktok />
        </a>
        <a href="https://www.youtube.com/@LumentEcuador" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white">
          <FaYoutube />
        </a>
        <a href="https://www.threads.com/@lument.uio" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition hover:text-white">
          <SiThreads />
        </a>
      </div>

      {/* Bloque comercial ligero */}
      <div className="mt-10 text-xs text-gray-500 space-y-2">
        <p>© {new Date().getFullYear()} LUMENT. Todos los derechos reservados.</p>
        <div className="flex justify-center gap-4">
          <a href="#" className="hover:text-gray-300 transition">Privacidad</a>
          <a href="#" className="hover:text-gray-300 transition">Términos</a>
        </div>
      </div>

      {/* Separador */}
      <div className="mt-8 mx-auto w-24 h-px bg-white/10" />

      {/* Firma ARGNIX (discreta) */}
      <div className="mt-6">
        <a
          href="/"
          className="text-sm font-black tracking-tighter transition hover:opacity-80"
        >
          <span className="text-white">ARGNIX</span>
          <span className="text-[#F5C542]">.</span>
        </a>

        <p className="mt-2 text-[10px] text-gray-600">
          Diseño y desarrollo digital
        </p>
      </div>
    </footer>
  );
};