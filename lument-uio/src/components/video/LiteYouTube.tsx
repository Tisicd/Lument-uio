import { useState } from "react";

interface Props {
  videoId: string;
}

export const LiteYouTube = ({ videoId }: Props) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div
      className="relative w-full h-full cursor-pointer overflow-hidden"
      onClick={() => setIsLoaded(true)}
    >
      {!isLoaded ? (
        <>
          <img
            src={thumbnail}
            alt="YouTube preview"
            className="w-full h-full object-cover"
            loading="lazy"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center text-black text-xl">
              ▶
            </div>
          </div>
        </>
      ) : (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      )}
    </div>
  );
};