import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Cpu, Wifi, Battery, Binary, Activity, Command, Music } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e7eb] selection:bg-cyan-500/30 overflow-hidden font-sans flex flex-col">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      
      {/* Header Bar */}
      <header className="h-20 bg-[#050505] border-b border-[#1f2937] flex items-center justify-between px-10 z-50 shrink-0">
        <div>
          <h1 className="text-2xl font-extrabold neon-cyan tracking-[2px] m-0 uppercase font-sans">
            NEON SYNTH SNAKE
          </h1>
          <p className="text-[10px] text-[#6b7280] m-0 uppercase tracking-[1px] font-mono">
            Experimental Hybrid Audio-Game System
          </p>
        </div>

        <div className="flex items-center gap-10 text-right">
          <div className="flex flex-col">
          </div>
          <div className="flex gap-10">
            {/* The score counters are now handled inside the SnakeGame component head, 
                but we can move them here if needed to strictly match the design HTML.
                For now, let's keep them in the game loop for responsiveness. */}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 grid grid-cols-[280px_1fr_280px] gap-6 p-8 relative overflow-hidden">
        
        {/* Left Side: Audio Library Preview */}
        <aside className="panel p-5 flex flex-col gap-4 overflow-hidden">
          <h2 className="text-[12px] uppercase tracking-[1px] text-[#9ca3af] mb-2 font-bold font-sans">
            AI Audio Library
          </h2>
          <div className="flex flex-col gap-3 overflow-y-auto pr-2">
            {[
              { title: 'Digital Pulse', artist: 'Neural Network A', active: true },
              { title: 'Cyber Dreams', artist: 'Synth-Mind 04', active: false },
              { title: 'Neural Echo', artist: 'WaveGen v2.1', active: false },
              { title: 'Bit Cascade', artist: 'Logic Leak', active: false },
            ].map((track, i) => (
              <div 
                key={i} 
                className={`p-3 rounded transition-all duration-200 cursor-pointer border border-transparent ${track.active ? 'track-active' : 'hover:bg-white/5'}`}
              >
                <div className={`text-sm font-semibold ${track.active ? 'text-[#22d3ee]' : 'text-white/80'}`}>{track.title}</div>
                <div className="text-[12px] text-[#9ca3af]">{track.artist}</div>
              </div>
            ))}
          </div>
        </aside>

        {/* Center: Game Panel */}
        <section className="flex flex-col items-center justify-center relative overflow-hidden">
           <div className="w-full h-full flex items-center justify-center perspective-[1000px]">
              <SnakeGame />
           </div>
           
           <div className="mt-6 text-[#6b7280] text-[12px] uppercase tracking-[2px] font-mono animate-pulse">
              Use Arrow Keys to Navigate
           </div>
        </section>

        {/* Right Side: Music Player Controls */}
        <aside className="panel p-5 flex flex-col overflow-hidden">
          <MusicPlayer />
        </aside>

      </main>

      {/* Footer Info */}
      <footer className="h-[60px] bg-[#050505] border-t border-[#1f2937] flex items-center justify-center text-[11px] text-[#4b5563] uppercase tracking-[1px] z-50 shrink-0">
        System Status: Optimal &bull; Latency: 4ms &bull; GPU Acceleration Active
      </footer>
    </div>
  );
}
