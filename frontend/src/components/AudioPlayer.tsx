"use client";

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AudioPlayer({ audioUrl }: { audioUrl: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Reset state when url changes
    setIsPlaying(false);
    setProgress(0);
    setIsLoaded(false);
  }, [audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration;
    if (total > 0) {
      setProgress((current / total) * 100);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 flex items-center bg-slate-800/50 rounded-full p-2 border border-slate-700/50 backdrop-blur-sm"
    >
      <audio 
        ref={audioRef}
        src={audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onCanPlay={() => setIsLoaded(true)}
        className="hidden"
      />
      
      <button 
        onClick={togglePlay}
        disabled={!isLoaded}
        className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-600 transition-colors text-white ${!isLoaded ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {!isLoaded ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : isPlaying ? (
          <Pause className="w-6 h-6 fill-current" />
        ) : (
          <Play className="w-6 h-6 fill-current ml-1" />
        )}
      </button>

      <div className="flex-grow mx-4 relative h-2 bg-slate-700/50 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-slate-300 mr-1">
        <Volume2 className="w-5 h-5" />
      </div>
    </motion.div>
  );
}
