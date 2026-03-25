import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music, Disc, User } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Genesis Protocol",
    artist: "AI Construct Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "Cybernetic Dreams",
    artist: "Neural Net Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Synth Mind Gamma",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => {
        console.error("Audio playback failed:", e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full max-w-md bg-black border-4 border-[#ff00ff] p-6 shadow-[8px_8px_0_#00ffff] relative overflow-hidden">
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />

      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="w-16 h-16 bg-[#00ffff] border-2 border-[#ff00ff] flex items-center justify-center flex-shrink-0">
          <Music className={`text-black ${isPlaying ? 'animate-pulse' : ''}`} size={32} />
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <Disc size={16} className="text-[#ff00ff]" />
            <h3 className="text-[#00ffff] font-bold truncate text-xl uppercase tracking-widest">
              {currentTrack.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <User size={14} className="text-[#ff00ff]" />
            <p className="text-[#ff00ff] text-lg font-mono truncate uppercase tracking-widest">
              {currentTrack.artist}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-[#00ffff] hover:text-[#ff00ff] hover:bg-[#00ffff]/20 transition-colors p-2 border-2 border-transparent hover:border-[#ff00ff]"
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 relative z-10">
        <div 
          className="h-4 bg-black border-2 border-[#00ffff] cursor-pointer relative"
          onClick={handleProgressClick}
        >
          <div 
            className="h-full bg-[#ff00ff] relative transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          >
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 relative z-10">
        <button 
          onClick={handlePrev}
          className="text-[#00ffff] hover:text-black hover:bg-[#00ffff] p-2 border-2 border-transparent hover:border-[#ff00ff] transition-all"
        >
          <SkipBack size={32} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-16 bg-black border-4 border-[#00ffff] flex items-center justify-center text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black hover:border-[#00ffff] transition-all shadow-[4px_4px_0_#ff00ff]"
        >
          {isPlaying ? <Pause size={32} className="fill-current" /> : <Play size={32} className="fill-current ml-1" />}
        </button>
        
        <button 
          onClick={handleNext}
          className="text-[#00ffff] hover:text-black hover:bg-[#00ffff] p-2 border-2 border-transparent hover:border-[#ff00ff] transition-all"
        >
          <SkipForward size={32} />
        </button>
      </div>
    </div>
  );
}
