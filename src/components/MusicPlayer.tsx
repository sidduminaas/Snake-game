import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, Disc } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  cover: string;
  url: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Cyber Wave 2077",
    artist: "Synth Mind AI",
    cover: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400&h=400&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#06b6d4"
  },
  {
    id: 2,
    title: "Neon Jungle",
    artist: "Primal Pixel",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&h=400&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#84cc16"
  },
  {
    id: 3,
    title: "Glitch Pulse",
    artist: "Bit Error",
    cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&h=400&auto=format&fit=crop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#d946ef"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex flex-col h-full bg-transparent">
      <div className="flex-1 flex flex-col items-center">
        <div className="w-full aspect-square bg-gradient-to-br from-[#06b6d4] to-[#d946ef] rounded-lg mb-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              src={currentTrack.cover}
              className="w-full h-full object-cover mix-blend-overlay opacity-60"
            />
          </AnimatePresence>
          <div className="absolute inset-0 flex items-center justify-center">
             <Disc className={`w-24 h-24 text-white/20 ${isPlaying ? 'animate-spin-slow' : ''}`} style={{ animationDuration: '8s' }} />
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-white m-0 text-center tracking-tight truncate w-full">{currentTrack.title}</h3>
        <p className="text-sm text-[#9ca3af] m-0 text-center truncate w-full font-mono uppercase tracking-widest">{currentTrack.artist}</p>
      </div>

      <div className="mt-auto pt-6">
        <div className="h-1 bg-[#374151] w-full rounded-full mb-2 overflow-hidden">
          <motion.div 
            className="h-full bg-[#22d3ee] shadow-[0_0_8px_rgba(34,211,238,0.6)]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'tween', ease: 'linear' }}
          />
        </div>
        
        <div className="flex justify-between text-[11px] font-mono text-[#9ca3af] uppercase mb-6">
          <span>{Math.floor(progress / 33)}:{((progress % 33) * 1.8).toFixed(0).padStart(2, '0')}</span>
          <span>03:20</span>
        </div>

        <div className="flex justify-center items-center gap-4">
          <button onClick={handlePrev} className="control-btn w-12 h-12">
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="control-btn bg-[#22d3ee] border-none text-[#050505] w-14 h-14 hover:bg-[#22d3ee]/80 hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            )}
          </button>

          <button onClick={handleNext} className="control-btn w-12 h-12">
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </div>
  );
}
