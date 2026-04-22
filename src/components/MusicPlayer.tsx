import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, ListMusic, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DUMMY_TRACKS, Track } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col gap-6 p-6 w-full max-w-md rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/5 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentTrack.id}
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <motion.div
            animate={isPlaying ? { scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-20 h-20 rounded-full border-2 border-cyan-500/50 flex items-center justify-center"
          >
            <div className="w-16 h-16 rounded-full border border-cyan-500/20" />
          </motion.div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <motion.h3 
          key={`title-${currentTrack.id}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl font-bold text-white tracking-tight"
        >
          {currentTrack.title}
        </motion.h3>
        <motion.p 
          key={`artist-${currentTrack.id}`}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-cyan-400 font-medium"
        >
          {currentTrack.artist}
        </motion.p>
      </div>

      <div className="space-y-4">
        {/* Progress Bar (Static Demo) */}
        <div className="space-y-1">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: '0%' }}
              animate={isPlaying ? { width: '45%' } : { width: '45%' }}
              className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
            <span>1:42</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <button className="p-2 text-white/40 hover:text-white transition-colors">
            <ListMusic size={20} />
          </button>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={prevTrack}
              className="p-2 text-white/60 hover:text-white transition-colors"
            >
              <SkipBack size={24} fill="currentColor" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform shadow-[0_0_25px_rgba(255,255,255,0.3)]"
            >
              {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
            </button>
            <button 
              onClick={nextTrack}
              className="p-2 text-white/60 hover:text-white transition-colors"
            >
              <SkipForward size={24} fill="currentColor" />
            </button>
          </div>

          <button className="p-2 text-white/40 hover:text-white transition-colors">
            <Volume2 size={20} />
          </button>
        </div>
      </div>

      {/* Track List Mini */}
      <div className="pt-6 border-t border-white/5">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30 block mb-4">Up Next</span>
        <div className="space-y-3">
          {DUMMY_TRACKS.map((track, i) => (
            <div 
              key={track.id} 
              className={`flex items-center gap-3 p-2 rounded-xl transition-colors cursor-pointer ${i === currentTrackIndex ? 'bg-cyan-500/10' : 'hover:bg-white/5'}`}
              onClick={() => {
                setCurrentTrackIndex(i);
                setIsPlaying(true);
              }}
            >
              <img src={track.coverUrl} className="w-10 h-10 rounded-lg object-cover" alt="" />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${i === currentTrackIndex ? 'text-cyan-400' : 'text-white'}`}>{track.title}</p>
                <p className="text-xs text-white/40 truncate">{track.artist}</p>
              </div>
              <span className="text-[10px] font-mono text-white/30">{track.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
