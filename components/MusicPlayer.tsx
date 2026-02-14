import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Music, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // -------------------------------------------------------------------------
  // 🎵 HOW TO ADD YOUR OWN SONG:
  // 1. Get an MP3 file of your song.
  // 2. Rename it to "song.mp3".
  // 3. Put it inside the "public" folder of this project.
  // 4. Change the line below to: const SONG_URL = "/song.mp3";
  // -------------------------------------------------------------------------
  
  // Currently using a royalty-free romantic piano track for demonstration
  const SONG_URL = "/Mark Ambor - Belong Together (Official Video).mp3"; 

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      
      // Attempt to play automatically
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((e) => {
          console.log("Autoplay blocked (browser policy), waiting for interaction", e);
          setIsPlaying(false);
        });
      }
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring" }}
      className="fixed bottom-4 right-4 z-[60] bg-white/90 backdrop-blur-md p-3 md:p-4 rounded-2xl shadow-2xl border border-valentine-200 flex items-center gap-3 md:gap-4 max-w-[90vw]"
    >
      <audio ref={audioRef} src={SONG_URL} loop />
      
      <div className={`bg-valentine-100 p-2 md:p-3 rounded-full ${isPlaying ? 'animate-spin-slow' : ''}`}>
        <Music className="w-5 h-5 md:w-6 md:h-6 text-valentine-500" />
      </div>

      <div className="flex flex-col mr-2">
        <span className="text-valentine-800 font-bold text-xs md:text-sm whitespace-nowrap">Romantic Vibes 🎵</span>
        <span className="text-valentine-500 text-[10px] md:text-xs">
          {isPlaying ? 'Playing now...' : 'Paused'}
        </span>
      </div>

      <div className="flex items-center gap-1 md:gap-2 border-l border-gray-200 pl-2 md:pl-4">
        <button 
          onClick={togglePlay}
          className="p-2 hover:bg-valentine-100 rounded-full transition-colors text-valentine-600 focus:outline-none"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        
        <button 
          onClick={toggleMute}
          className="p-2 hover:bg-valentine-100 rounded-full transition-colors text-valentine-400 focus:outline-none"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </motion.div>
  );
};

export default MusicPlayer;