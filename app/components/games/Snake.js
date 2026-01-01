"use client";

import { useState, useEffect, useCallback } from "react";

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const INITIAL_SPEED = 150;

export default function Snake() {
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [food, setFood] = useState({ x: 15, y: 15 });
    const [direction, setDirection] = useState(INITIAL_DIRECTION);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(INITIAL_SPEED);

    const generateFood = useCallback((currentSnake) => {
        let newFood;
        do {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE),
            };
        } while (
            currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)
        );
        return newFood;
    }, []);

    const resetGame = () => {
        setSnake(INITIAL_SNAKE);
        setFood(generateFood(INITIAL_SNAKE));
        setDirection(INITIAL_DIRECTION);
        setGameOver(false);
        setScore(0);
        setIsPlaying(true);
        setSpeed(INITIAL_SPEED);
    };

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (!isPlaying || gameOver) return;

            switch (e.key) {
                case "ArrowUp":
                    if (direction.y === 0) setDirection({ x: 0, y: -1 });
                    break;
                case "ArrowDown":
                    if (direction.y === 0) setDirection({ x: 0, y: 1 });
                    break;
                case "ArrowLeft":
                    if (direction.x === 0) setDirection({ x: -1, y: 0 });
                    break;
                case "ArrowRight":
                    if (direction.x === 0) setDirection({ x: 1, y: 0 });
                    break;
            }
        };

        window.addEventListener("keydown", handleKeyPress);
        return () => window.removeEventListener("keydown", handleKeyPress);
    }, [direction, isPlaying, gameOver]);

    useEffect(() => {
        if (!isPlaying || gameOver) return;

        const moveSnake = () => {
            setSnake((prevSnake) => {
                const newHead = {
                    x: prevSnake[0].x + direction.x,
                    y: prevSnake[0].y + direction.y,
                };

                // Check wall collision
                if (
                    newHead.x < 0 ||
                    newHead.x >= GRID_SIZE ||
                    newHead.y < 0 ||
                    newHead.y >= GRID_SIZE
                ) {
                    setGameOver(true);
                    setIsPlaying(false);
                    if (score > highScore) setHighScore(score);
                    return prevSnake;
                }

                // Check self collision
                if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
                    setGameOver(true);
                    setIsPlaying(false);
                    if (score > highScore) setHighScore(score);
                    return prevSnake;
                }

                const newSnake = [newHead, ...prevSnake];

                // Check food collision
                if (newHead.x === food.x && newHead.y === food.y) {
                    setScore((prev) => prev + 10);
                    setFood(generateFood(newSnake));
                    // Increase speed slightly
                    setSpeed((prev) => Math.max(50, prev - 5));
                } else {
                    newSnake.pop();
                }

                return newSnake;
            });
        };

        const gameLoop = setInterval(moveSnake, speed);
        return () => clearInterval(gameLoop);
    }, [direction, food, isPlaying, gameOver, score, highScore, speed, generateFood]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-4">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
                🐍 Snake Game
            </h2>

            {/* Score Board */}
            <div className="flex gap-4 mb-6">
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Score</div>
                    <div className="text-2xl font-bold text-green-500">{score}</div>
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">High Score</div>
                    <div className="text-2xl font-bold text-yellow-500">{highScore}</div>
                </div>
            </div>

            {/* Game Board */}
            <div
                className="relative bg-[var(--card-bg)] border-4 border-[var(--border-color)] rounded-lg mb-6"
                style={{
                    width: GRID_SIZE * CELL_SIZE,
                    height: GRID_SIZE * CELL_SIZE,
                }}
            >
                {/* Snake */}
                {snake.map((segment, index) => (
                    <div
                        key={index}
                        className="absolute bg-gradient-to-br from-green-400 to-emerald-600 rounded-sm"
                        style={{
                            left: segment.x * CELL_SIZE,
                            top: segment.y * CELL_SIZE,
                            width: CELL_SIZE - 2,
                            height: CELL_SIZE - 2,
                        }}
                    />
                ))}

                {/* Food */}
                <div
                    className="absolute bg-gradient-to-br from-red-400 to-rose-600 rounded-full animate-pulse-custom"
                    style={{
                        left: food.x * CELL_SIZE,
                        top: food.y * CELL_SIZE,
                        width: CELL_SIZE - 2,
                        height: CELL_SIZE - 2,
                    }}
                />

                {/* Game Over Overlay */}
                {gameOver && (
                    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center rounded-lg animate-fadeIn">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-red-500 mb-4">Game Over!</p>
                            <p className="text-xl text-white mb-4">Score: {score}</p>
                            <button onClick={resetGame} className="btn-primary">
                                Play Again
                            </button>
                        </div>
                    </div>
                )}

                {/* Start Screen */}
                {!isPlaying && !gameOver && (
                    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center rounded-lg">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-white mb-4">
                                Use Arrow Keys to Control
                            </p>
                            <button onClick={resetGame} className="btn-primary">
                                Start Game
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Instructions */}
            <div className="text-center opacity-70 text-sm">
                <p>Use arrow keys to move • Eat food to grow • Don't hit walls or yourself!</p>
            </div>
        </div>
    );
}
