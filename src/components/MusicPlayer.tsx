import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Drift (AI Gen)',
    artist: 'SynthWave Alpha',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 2,
    title: 'Midnight Overdrive (AI Gen)',
    artist: 'Cyber Beta',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: 3,
    title: 'Grid Runner (AI Gen)',
    artist: 'Vector Delta',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  // Initialize playback correctly if starting directly
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
      // Start playing by default on load if possible, though browsers might block it.
      // So we set it to true but handle the promise catch silently.
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlayState = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const playNext = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  }, []);

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const { currentTime, duration } = audioRef.current;
      setProgress(duration ? (currentTime / duration) * 100 : 0);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="bg-zinc-900/80 backdrop-blur border border-fuchsia-500/30 rounded-xl p-4 shadow-[0_0_20px_rgba(217,70,239,0.15)] flex flex-col gap-4 w-full max-w-sm">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={playNext}
        onTimeUpdate={handleTimeUpdate}
      />
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded bg-gradient-to-br from-fuchsia-600 to-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.5)] flex items-center justify-center">
          <Music className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 truncate drop-shadow-[0_0_2px_rgba(217,70,239,0.8)]">
            {currentTrack.title}
          </h3>
          <p className="text-sm text-cyan-200/70 truncate">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 shadow-[0_0_10px_rgba(34,211,238,1)] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <button 
            onClick={toggleMute}
            className="p-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/40 rounded-full transition-colors outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={playPrev}
            className="p-2 text-zinc-300 hover:text-fuchsia-400 hover:bg-fuchsia-900/40 rounded-full transition-colors outline-none focus:ring-2 focus:ring-fuchsia-500"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          <button 
            onClick={togglePlayState}
            className="p-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full shadow-[0_0_15px_rgba(217,70,239,0.6)] transform hover:scale-105 transition-all outline-none focus:ring-2 focus:ring-fuchsia-400 focus:ring-offset-2 focus:ring-offset-zinc-900"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
          <button 
            onClick={playNext}
            className="p-2 text-zinc-300 hover:text-fuchsia-400 hover:bg-fuchsia-900/40 rounded-full transition-colors outline-none focus:ring-2 focus:ring-fuchsia-500"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
