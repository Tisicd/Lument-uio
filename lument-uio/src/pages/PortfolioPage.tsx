import { FloatingCTA } from "../components/cta/FloatingCTA";
import { Header } from "../components/layout/Header";
import { VideoFeed } from "../sections/VideoFeed";

export const PortfolioPage = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="vignette-dark" />
      <Header />
      <VideoFeed />
      <FloatingCTA />
    </main>
  );
};
