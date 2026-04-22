import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-pink-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] right-[15%] w-[30%] h-[30%] bg-purple-500/5 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* Navigation / Header */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500 shadow-[0_0_15px_#06b6d4] flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-sm rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase italic">Neon Snake & Beats</span>
        </div>
        <div className="flex gap-8 text-[11px] font-mono uppercase tracking-[0.2em] text-white/40">
          <a href="#" className="hover:text-cyan-400 transition-colors">Arcade</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Soundtrack</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Terminal</a>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-start max-w-7xl mx-auto">
          {/* Left: Game Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="h-[1px] w-12 bg-cyan-500" />
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-cyan-400">Deep Space Terminal</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter uppercase leading-none italic">
                Pulse <span className="text-transparent stroke-text">Surfer</span>
              </h1>
            </div>

            <div className="flex justify-center xl:justify-start">
              <SnakeGame />
            </div>

            <div className="flex flex-wrap gap-4 mt-8 opacity-40 grayscale group hover:grayscale-0 transition-all duration-500">
               <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase">System Integrity</span>
                  <span className="text-sm font-bold">STABLE</span>
               </div>
               <div className="flex flex-col ml-8 border-l border-white/20 pl-8">
                  <span className="text-[10px] font-mono uppercase">Neural Sync</span>
                  <span className="text-sm font-bold text-cyan-400">98.2%</span>
               </div>
            </div>
          </motion.div>

          {/* Right: Music Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="sticky top-12"
          >
            <MusicPlayer />
            
            <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
              <p className="text-xs text-white/40 leading-relaxed font-mono">
                [SYSTEM_LOG]: Welcome to Neon Snake. Use arrow keys to navigate the grid. 
                Collect energy pulses to increase length. Music synchronization active.
                <br /><br />
                V-0.92-BETA // BUILT FOR AI LOVERS
              </p>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="relative z-10 py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">© 2026 AI VOYAGER NETWORKS</span>
          <div className="flex gap-4">
             <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
             <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse [animation-delay:200ms]" />
             <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse [animation-delay:400ms]" />
          </div>
        </div>
      </footer>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.2);
        }
        @keyframes pulse-custom {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

