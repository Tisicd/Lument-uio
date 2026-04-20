import { Hero } from "./sections/Hero";
import { FloatingCTA } from "./components/cta/FloatingCTA";

function App() {
  return (
    <main className="bg-background text-foreground">
      {/* 🎬 HERO */}
      <Hero />

      {/* 💬 CTA persistente */}
      <FloatingCTA />
    </main>
  );
}

export default App;