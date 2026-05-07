import { FloatingCTA } from "../components/cta/FloatingCTA";
import { Header } from "../components/layout/Header";
import { Footer } from "../sections/Footer";
import { Hero } from "../sections/Hero";
import { NewsBoard } from "../sections/NewsBoard";
import { Services } from "../sections/Services";

export const HomePage = () => {
  return (
    <main className="bg-white text-black">
      <Header />
      <Hero />
      <NewsBoard />
      <Services />
      <Footer />
      <FloatingCTA />
    </main>
  );
};
