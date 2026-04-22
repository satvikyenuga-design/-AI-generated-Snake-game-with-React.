import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

interface Point {
  x: number;
  y: number;
}

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [nextDirection, setNextDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const isOnSnake = currentSnake.some(p => p.x === newFood.x && p.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  const gameLoop = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const newHead = {
        x: (prevSnake[0].x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
        y: (prevSnake[0].y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
      };

      setDirection(nextDirection);

      // Check collision with self
      if (prevSnake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, isGameOver, isPaused, nextDirection, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const timer = setInterval(gameLoop, GAME_SPEED);
    return () => clearInterval(timer);
  }, [gameLoop]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid (subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Food (Neon Pink)
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(food.x * size + size / 2, food.y * size + size / 2, size / 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Snake (Neon Cyan)
    snake.forEach((p, i) => {
      ctx.fillStyle = i === 0 ? '#00ffff' : '#00bfff';
      if (i === 0) {
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#00ffff';
      }
      ctx.fillRect(p.x * size + 1, p.y * size + 1, size - 2, size - 2);
      ctx.shadowBlur = 0;
    });
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center gap-6 p-8 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl">
      <div className="flex justify-between w-full px-2 font-mono relative">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-cyan-400/60">Score</span>
          <span className="text-3xl font-bold text-white tracking-tighter">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-pink-400/60">Status</span>
          <span className={`text-xl font-bold uppercase ${isPaused ? 'text-yellow-400' : 'text-green-400'}`}>
            {isGameOver ? 'Game Over' : isPaused ? 'Paused' : 'Playing'}
          </span>
        </div>

        {/* Floating Label from Screenshot */}
        <div className="absolute left-[calc(100%+2rem)] top-1/2 -translate-y-1/2 whitespace-nowrap">
          <div className="px-4 py-2 border border-cyan-500/50 rounded-sm bg-cyan-500/5">
             <span className="text-cyan-400 font-bold tracking-tight">Snake Game</span>
          </div>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-lg shadow-[0_0_50px_-12px_rgba(0,255,255,0.3)] border border-cyan-500/20"
        />
        
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-lg"
            >
              <div className="text-center">
                <h2 className="text-4xl font-bold mb-6 text-white tracking-tighter">
                  {isGameOver ? 'MISSION FAILED' : 'PAUSED'}
                </h2>
                <button
                  onClick={isGameOver ? resetGame : () => setIsPaused(false)}
                  className="px-8 py-3 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(0,255,255,0.4)]"
                >
                  {isGameOver ? 'Try Again' : 'Resume'}
                </button>
                <p className="mt-4 text-white/50 text-xs font-mono">Press SPACE to toggle</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
          <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Controls</span>
          <div className="flex gap-2">
            <kbd className="px-2 py-1 bg-white/10 rounded text-[10px] text-white/80">ARROWS</kbd>
            <kbd className="px-2 py-1 bg-white/10 rounded text-[10px] text-white/80">SPACE</kbd>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
          <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Level</span>
          <span className="text-xl font-bold text-white">01</span>
        </div>
      </div>
    </div>
  );
};
