import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RefreshCcw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true); // start paused

  const canvasRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef(INITIAL_DIRECTION); // Keep track instantly for inputs
  
  // Update ref when state changes
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check collision with snake
      const onSnake = currentSnake.some((s) => s.x === newFood.x && s.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling only for arrow keys
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }

      if (isGameOver) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ': // spacebar to toggle pause
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
          // Keep tail
        } else {
          newSnake.pop(); // Remove tail
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [direction, food, isGameOver, isPaused, generateFood, score]);

  const handleGameOver = () => {
    setIsGameOver(true);
    setHighScore((prev) => Math.max(prev, score));
  };

  return (
    <div className="flex flex-col items-center">
      {/* Game Header / Stats */}
      <div className="w-full max-w-[400px] mb-6 flex justify-between items-center px-4 py-3 bg-zinc-950/80 border border-cyan-500/40 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.2)] backdrop-blur">
        <div className="flex flex-col">
          <span className="text-cyan-400/70 text-xs font-bold tracking-wider uppercase">Score</span>
          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-200 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsPaused(!isPaused)}
            className="p-2 text-zinc-400 hover:text-cyan-300 hover:bg-zinc-800 rounded-full transition ml-2 outline-none"
            title={isPaused ? "Play" : "Pause"}
          >
            {isPaused && !isGameOver ? <Play size={24} /> : <Pause size={24} />}
          </button>
          
          <div className="flex flex-col items-end">
            <span className="text-fuchsia-400/70 text-xs font-bold tracking-wider uppercase flex items-center gap-1">
              <Trophy size={10} className="text-fuchsia-400" /> Best
            </span>
            <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-fuchsia-200 drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">
              {highScore.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Game Grid Container */}
      <div 
        className="relative bg-zinc-950/90 border border-zinc-800 rounded-2xl p-2 shadow-[0_0_30px_rgba(0,0,0,0.8)]"
      >
        {/* The Grid */}
        <div 
          ref={canvasRef}
          className="relative grid bg-zinc-900 border border-zinc-700/50 rounded-lg overflow-hidden"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)',
          }}
        >
          {/* Render Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`snake-${index}`}
                className={`rounded-sm transition-all duration-75 ${
                  isHead 
                    ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] z-10' 
                    : 'bg-cyan-500/80 shadow-[0_0_5px_rgba(34,211,238,0.5)]'
                }`}
                style={{
                  gridColumn: segment.x + 1,
                  gridRow: segment.y + 1,
                  transform: isHead ? 'scale(1.1)' : 'scale(0.9)',
                }}
              />
            );
          })}

          {/* Render Food */}
          <div
            className="bg-fuchsia-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(217,70,239,1)]"
            style={{
              gridColumn: food.x + 1,
              gridRow: food.y + 1,
              transform: 'scale(0.8)'
            }}
          />

          {/* Overlays */}
          {isGameOver && (
            <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
              <h2 className="text-4xl font-black text-fuchsia-500 mb-2 drop-shadow-[0_0_15px_rgba(217,70,239,0.8)]">GAME OVER</h2>
              <p className="text-cyan-200 mb-6 font-mono tracking-widest text-lg">SCORE: {score}</p>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-wider rounded-full shadow-[0_0_20px_rgba(34,211,238,0.6)] transform hover:scale-105 transition-all outline-none"
              >
                <RefreshCcw size={20} />
                Restart Node
              </button>
            </div>
          )}

          {!isGameOver && isPaused && score === 0 && (
             <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
               <button
                 onClick={() => setIsPaused(false)}
                 className="flex items-center gap-2 px-8 py-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-black uppercase tracking-widest rounded-full shadow-[0_0_25px_rgba(217,70,239,0.6)] transform hover:scale-105 transition-all outline-none"
               >
                 <Play size={24} fill="currentColor" />
                 Start Grid
               </button>
               <p className="mt-4 text-cyan-400/80 font-mono text-sm tracking-widest drop-shadow">USE WASD OR ARROWS</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
