import { useState } from "react";

interface Props {
  videoId: string;
}

export const TikTokEmbed = ({ videoId }: Props) => {
  const [load, setLoad] = useState(false);

  return (
    <div
      className="relative w-full h-full bg-black flex items-center justify-center cursor-pointer"
      onClick={() => setLoad(true)}
    >
      {!load ? (
        <div className="text-white text-sm opacity-70">
          ▶ Ver video
        </div>
      ) : (
        <iframe
          src={`https://www.tiktok.com/embed/v2/${videoId}`}
          className="w-full h-full"
          allowFullScreen
        />
      )}
    </div>
  );
};