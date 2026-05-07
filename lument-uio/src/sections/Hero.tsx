import { motion } from "framer-motion";

export const Hero = () => {
  const logoLetters = "LUMENT".split("");

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white text-black neon-container">

      {/* 🎥 Video (temporalmente desactivado) */}
      {/*
      <video
        poster="/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      */}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/90" />
      <div className="vignette-light" />
      <div className="neon-overlay" />

      {/* Contenido */}
      <div className="relative z-10 text-center px-6 max-w-2xl">

        {/* Pre-headline */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="block text-xs md:text-sm tracking-[0.3em] uppercase text-black/60"
        >
          una vez más...
        </motion.span>

        {/* Logo */}
        <motion.h1
          initial="hidden"
          animate="visible"
          className="mt-2 text-5xl md:text-6xl font-serif tracking-widest flex justify-center"
        >
          {logoLetters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              className="hero-letter"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{
                delay: index * 0.08,
                duration: 0.5,
                ease: "easeOut",
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.h1>


        {/* Subtexto */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-4 text-xs md:text-base text-gray-700 max-w-xl  mx-auto leading-relaxed"
        >
          Fotografía, video y dirección creativa para artistas, marcas y agencias
          que buscan destacar, crecer y posicionarse.
        </motion.p>

        {/* CTA (ligero, sin botón por ahora) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <span className="text-xs text-gray-500">
            Respuesta en menos de 24h
          </span>
        </motion.div>

      </div>
    </section>
  );
};