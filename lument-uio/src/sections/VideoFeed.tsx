import { LiteYouTube } from "../components/video/LiteYouTube";
import { TikTokEmbed } from "../components/video/TikTokEmbed";
import { portfolioItems } from "../data/portfolio";

export const VideoFeed = () => {
  return (
    <section className="h-screen overflow-y-scroll snap-y snap-mandatory bg-black pt-16">
      <div className="vignette-dark" />
      {portfolioItems.map((item) => (
        <div key={item.id} className="h-screen snap-start flex items-center justify-center px-4">
          <div className="w-full max-w-md">
            <div className="h-[72vh] overflow-hidden rounded-xl shadow-neon">
              {item.type === "youtube" ? (
                <LiteYouTube videoId={item.videoId} />
              ) : (
                <TikTokEmbed videoId={item.videoId} />
              )}
            </div>
            <div className="mt-4 border-l border-cyan-300/50 pl-4">
              <h2 className="font-serif text-xl text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};