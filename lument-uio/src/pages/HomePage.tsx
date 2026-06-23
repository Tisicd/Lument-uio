import { FloatingCTA } from "../components/cta/FloatingCTA";
import { Header } from "../components/layout/Header";

import { Footer } from "../sections/Footer";
import { Hero } from "../sections/Hero";
import { NewsBoard } from "../sections/NewsBoard";
import { Services } from "../sections/Services";
import { Team } from "../sections/Team";

export const HomePage = () => {
  return (
    <main className="bg-white text-black overflow-hidden">
      <Header />

      {/* HERO */}
      <Hero />

      {/* EQUIPO */}
      <Team />

      {/* SERVICIOS */}
      <Services />

      {/* NOTICIAS / ACTIVIDAD */}
      <NewsBoard /> 

      {/* FOOTER */}
      <Footer />

      {/* CTA flotante */}
      <FloatingCTA />
    </main>
  );
};