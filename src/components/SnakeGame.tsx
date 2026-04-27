import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Play, RotateCcw } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood({ x: 5, y: 5 });
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
        };

        // Check collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check collision with food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const nextScore = s + 10;
            if (nextScore > highScore) setHighScore(nextScore);
            return nextScore;
          });
          setFood(generateFood(newSnake));
          setSpeed(prev => Math.max(prev - 2, 60));
          return newSnake;
        }

        newSnake.pop();
        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, speed);
    return () => clearInterval(gameInterval);
  }, [direction, food, isPaused, isGameOver, speed, highScore, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0c0c0e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Food
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#f472b6';
    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw Snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.shadowBlur = 5;
      ctx.shadowColor = '#22d3ee';
      ctx.fillStyle = '#22d3ee';
      
      const padding = 1;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });

    // Reset shadow for performance
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center w-full">
      <div className="mb-8 flex w-full justify-between items-start px-2">
        <div className="hidden">
           {/* Original titles hidden, we use the app header now */}
        </div>
        <div className="flex w-full justify-between gap-10">
          <div>
            <p className="text-[10px] font-mono text-[#9ca3af] uppercase tracking-wider">Current Score</p>
            <p className="text-3xl font-bold font-sans neon-pink">{score.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-mono text-[#9ca3af] uppercase tracking-wider">High Score</p>
            <p className="text-3xl font-bold font-sans text-[#9ca3af]">{highScore.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="relative group p-1 bg-[#1f2937] rounded-lg">
        <canvas
          ref={canvasRef}
          width={440}
          height={440}
          className="rounded shadow-2xl bg-[#0c0c0e] neon-border-cyan cursor-none"
          id="snake-canvas"
        />

        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex items-center justify-center bg-[#050505]/90 backdrop-blur-sm rounded"
            >
              <div className="text-center p-8">
                {isGameOver ? (
                  <motion.div
                    initial={{ scale: 0.9, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                  >
                    <Trophy className="w-12 h-12 text-[#f472b6] mx-auto mb-4 filter drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]" />
                    <h3 className="text-2xl font-black neon-pink mb-2 tracking-tight">SEQUENCE TERMINATED</h3>
                    <p className="text-[#9ca3af] font-mono text-xs mb-8 uppercase tracking-widest">Final Registry Score: {score}</p>
                    <button
                      onClick={resetGame}
                      className="control-btn px-8 py-3 w-full font-bold text-xs tracking-widest uppercase hover:text-[#22d3ee]"
                    >
                       REBOOT SYSTEM
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ scale: 0.9, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                  >
                    <h3 className="text-2xl font-black neon-cyan mb-6 tracking-tight">SYSTEM STANDBY</h3>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="group relative px-10 py-4 bg-[#22d3ee] text-[#050505] font-black rounded-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(34,211,238,0.4)] uppercase text-sm tracking-widest"
                    >
                       INITIALIZE LINK
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-10 flex gap-6">
        {['W', 'S', 'A', 'D'].map((key) => (
          <div key={key} className="flex flex-col items-center">
             <div className="w-9 h-9 rounded-md border border-[#374151] flex items-center justify-center text-[11px] font-mono text-[#9ca3af] bg-[#1f2937]/50 shadow-inner">
               {key}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
