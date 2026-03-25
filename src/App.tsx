import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00ffff] font-mono selection:bg-[#ff00ff]/50 overflow-hidden relative flex flex-col screen-tear">
      {/* Global Background Effects */}
      <div className="bg-noise"></div>
      <div className="scanlines"></div>
      
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        {/* Harsh Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ffff_1px,transparent_1px),linear-gradient(to_bottom,#00ffff_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 py-8 text-center border-b-4 border-[#ff00ff] bg-black/50">
        <h1 
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#00ffff] glitch-text drop-shadow-[4px_4px_0_#ff00ff]"
          data-text="SYS.OP.SNAKE_PROTOCOL"
        >
          SYS.OP.SNAKE_PROTOCOL
        </h1>
        <p 
          className="text-[#ff00ff] font-mono tracking-[0.3em] text-xl md:text-3xl mt-4 uppercase font-bold glitch-text drop-shadow-[2px_2px_0_#00ffff]"
          data-text="INITIALIZING GLITCH ART PROTOCOL..."
        >
          INITIALIZING GLITCH ART PROTOCOL...
        </p>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 p-6 max-w-7xl mx-auto w-full">
        
        {/* Left/Top: Music Player */}
        <div className="w-full lg:w-auto flex justify-center lg:justify-end order-2 lg:order-1">
          <MusicPlayer />
        </div>

        {/* Right/Center: Game */}
        <div className="w-full lg:w-auto flex justify-center order-1 lg:order-2">
          <SnakeGame />
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-[#00ffff] font-mono text-xl border-t-4 border-[#00ffff] bg-black/50">
        &gt; _ SYSTEM ACTIVE // AI CONSTRUCT 2026 // NO SIGNAL
      </footer>
    </div>
  );
}
