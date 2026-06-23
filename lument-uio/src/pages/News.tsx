import { Header } from "../components/layout/Header";
import { Footer } from "../sections/Footer";
import { NewsFeed } from "../sections/news/NewsFeed";

export const News = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <NewsFeed />
      <Footer />
    </main>
  );
};