import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "../../constants/contact";

export const Header = () => {
  const logoLetters = "LUMENT".split("");

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="font-serif text-lg tracking-widest text-black"
          aria-label="LUMENT Home"
        >
          <span className="inline-flex">
            {logoLetters.map((letter, index) => (
              <span key={`${letter}-${index}`} className="logo-letter">
                {letter}
              </span>
            ))}
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-5 text-sm font-medium text-black/80">

          <Link to="/" className="transition hover:text-black">
            Home
          </Link>

          <a
            href="/#nosotros"
            className="transition hover:text-black"
          >
            Nosotros
          </a>


          <Link
            to="/portfolio"
            className="transition hover:text-black"
          >
            Portfolio
          </Link>

          <Link
            to="/news"
            className="transition hover:text-black"
          >
            News
          </Link>

          <Link
            to="/servicios"
            className="transition hover:text-black"
          >
            Servicios
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="
              rounded-lg
              border
              border-black/15
              px-3
              py-1.5
              transition
              hover:border-cyan-400/50
              hover:shadow-[0_0_22px_rgba(34,211,238,0.35)]
            "
          >
            WhatsApp
          </a>

        </nav>
      </div>
    </header>
  );
};