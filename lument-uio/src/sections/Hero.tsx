import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white text-black neon-container">

      {/* 🎥 Video */}
      <video
        poster="/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* fallback overlay */}
      <div className="absolute inset-0 bg-white/60" />

      {/* 🌈 Neon */}
      <div className="neon-overlay" />

      {/* 🧠 Contenido */}
      <div className="relative z-10 text-center px-6 max-w-2xl">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif text-luxury"
        >
          LUMENT
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-lg text-gray-700"
        >
          Producción audiovisual que convierte ideas en impacto visual
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <a
            href="https://wa.me/593XXXXXXXXX"
            className="cta-neon"
          >
            Cotiza tu producción
          </a>
        </motion.div>

      </div>
    </section>
  );
};