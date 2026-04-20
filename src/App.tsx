/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-between p-4 overflow-hidden font-sans selection:bg-fuchsia-500/30 text-zinc-100 relative">
      
      {/* Background glow effects */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />

      {/* Header */}
      <header className="w-full max-w-4xl pt-6 pb-4 flex flex-col items-center z-10 relative">
        <div className="flex items-center gap-3 mb-2">
          <Gamepad2 className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 via-fuchsia-400 to-purple-500 tracking-tighter drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">
            NEON SNAKE
          </h1>
        </div>
        <p className="text-sm font-mono text-cyan-200/60 tracking-widest uppercase">
          Synthesize & Survive
        </p>
      </header>

      {/* Main Content (Game) */}
      <main className="flex-1 w-full max-w-4xl flex items-center justify-center relative z-10 py-6">
        <SnakeGame />
      </main>

      {/* Footer (Music Player) */}
      <footer className="w-full flex justify-center pb-8 pt-4 z-20 relative">
        <MusicPlayer />
      </footer>
    </div>
  );
}
