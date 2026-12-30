"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      // Browser controls remain available if autoplay/play is interrupted
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg bg-black aspect-video max-w-5xl mx-auto">
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        controls
        preload="metadata"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src="/images/aboutpage/about_video.mp4#t=2" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play SkillKwiz overview video"
          className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer group"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 bg-[#00418d]/90 group-hover:bg-[#00418d] rounded-full flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-110">
            <Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-1 fill-white" />
          </span>
        </button>
      )}
    </div>
  );
}
