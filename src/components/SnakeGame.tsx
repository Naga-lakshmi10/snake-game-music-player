import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useInterval } from '../lib/useInterval';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // Moving up
const GAME_SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const lastProcessedDirection = useRef<Point>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    if (currentSnake.length >= GRID_SIZE * GRID_SIZE) {
      return { x: -1, y: -1 }; // No space left
    }
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    lastProcessedDirection.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
    setHasStarted(false);
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameOver) return;

      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'Escape') {
        if (hasStarted) setIsPaused((prev) => !prev);
        return;
      }

      if (isPaused || !hasStarted) {
        if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(e.key.toLowerCase())) {
           setHasStarted(true);
           setIsPaused(false);
        } else {
           return;
        }
      }

      setDirection((prevDir) => {
        const currentDir = lastProcessedDirection.current;
        switch (e.key.toLowerCase()) {
          case 'arrowup':
          case 'w':
            return currentDir.y === 1 ? prevDir : { x: 0, y: -1 };
          case 'arrowdown':
          case 's':
            return currentDir.y === -1 ? prevDir : { x: 0, y: 1 };
          case 'arrowleft':
          case 'a':
            return currentDir.x === 1 ? prevDir : { x: -1, y: 0 };
          case 'arrowright':
          case 'd':
            return currentDir.x === -1 ? prevDir : { x: 1, y: 0 };
          default:
            return prevDir;
        }
      });
    },
    [gameOver, isPaused, hasStarted]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const gameLoop = () => {
    if (gameOver || isPaused || !hasStarted) return;

    lastProcessedDirection.current = direction;

    const head = snake[0];
    const newHead = {
      x: head.x + direction.x,
      y: head.y + direction.y,
    };

    // Check wall collision
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE
    ) {
      handleGameOver();
      return;
    }

    // Check self collision
    if (
      snake.some(
        (segment) => segment.x === newHead.x && segment.y === newHead.y
      )
    ) {
      handleGameOver();
      return;
    }

    const newSnake = [newHead, ...snake];

    // Check food collision
    if (newHead.x === food.x && newHead.y === food.y) {
      setScore(score + 10);
      setFood(generateFood(newSnake));
      setSnake(newSnake);
    } else {
      newSnake.pop(); // Remove tail if no food eaten
      setSnake(newSnake);
    }
  };

  const handleGameOver = () => {
    setGameOver(true);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  useInterval(gameLoop, gameOver || isPaused || !hasStarted ? null : GAME_SPEED);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-black border-4 border-[#00ffff] shadow-[8px_8px_0_#ff00ff]">
      
      {/* Header / Scoreboard */}
      <div className="flex justify-between w-full max-w-[400px] mb-6 px-4">
        <div className="flex flex-col items-start">
          <span className="text-[#ff00ff] text-xl uppercase tracking-widest font-mono">Score</span>
          <span className="text-4xl font-bold text-[#00ffff] font-mono drop-shadow-[2px_2px_0_#ff00ff]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#00ffff] text-xl uppercase tracking-widest font-mono flex items-center gap-2">
            <Trophy size={16} /> High Score
          </span>
          <span className="text-4xl font-bold text-[#ff00ff] font-mono drop-shadow-[2px_2px_0_#00ffff]">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative group">
        <div
          className="grid bg-black border-4 border-[#ff00ff]"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)',
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full border-[1px] border-[#00ffff]/20 ${
                  isSnakeHead
                    ? 'bg-[#00ffff]'
                    : isSnakeBody
                    ? 'bg-[#00ffff]/80'
                    : isFood
                    ? 'bg-[#ff00ff] animate-pulse'
                    : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(!hasStarted && !gameOver) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 border-4 border-[#00ffff]">
            <div className="text-[#00ffff] mb-4 animate-pulse">
              <Play size={64} />
            </div>
            <p className="text-[#ff00ff] font-mono text-xl tracking-widest uppercase text-center px-4">Press any arrow key to start</p>
          </div>
        )}

        {isPaused && hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 border-4 border-[#ff00ff]">
            <div className="text-[#ff00ff] mb-4">
              <Pause size={64} />
            </div>
            <p className="text-[#00ffff] font-mono text-2xl tracking-widest uppercase glitch-text" data-text="PAUSED">PAUSED</p>
            <p className="text-[#ff00ff] font-mono text-lg mt-4 uppercase">Press Space to resume</p>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-[#ff00ff] screen-tear">
            <h2 className="text-5xl font-black text-[#ff00ff] mb-2 uppercase tracking-widest glitch-text" data-text="FATAL ERROR">
              FATAL ERROR
            </h2>
            <p className="text-[#00ffff] font-mono text-2xl mb-8 uppercase">Final Score: {score}</p>
            <button
              onClick={resetGame}
              className="flex items-center gap-2 px-6 py-4 bg-black text-[#00ffff] border-4 border-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-colors font-mono uppercase tracking-widest text-xl shadow-[4px_4px_0_#ff00ff]"
            >
              <RotateCcw size={24} /> Reboot
            </button>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="mt-8 flex gap-6 text-[#00ffff] font-mono text-lg uppercase tracking-widest">
        <span className="flex items-center gap-2"><kbd className="bg-black px-2 py-1 border-2 border-[#ff00ff]">WASD</kbd> / <kbd className="bg-black px-2 py-1 border-2 border-[#ff00ff]">Arrows</kbd> move</span>
        <span className="flex items-center gap-2"><kbd className="bg-black px-2 py-1 border-2 border-[#ff00ff]">Space</kbd> pause</span>
      </div>
    </div>
  );
}
