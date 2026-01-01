"use client";

import { useState, useEffect, useCallback } from "react";

const GRID_SIZE = 4;

const initializeGrid = () => {
    const grid = Array(GRID_SIZE)
        .fill(null)
        .map(() => Array(GRID_SIZE).fill(0));
    addRandomTile(grid);
    addRandomTile(grid);
    return grid;
};

const addRandomTile = (grid) => {
    const emptyCells = [];
    for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
            if (grid[i][j] === 0) {
                emptyCells.push({ i, j });
            }
        }
    }
    if (emptyCells.length > 0) {
        const { i, j } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        grid[i][j] = Math.random() < 0.9 ? 2 : 4;
    }
};

const getTileColor = (value) => {
    const colors = {
        0: "bg-[var(--card-bg)]",
        2: "bg-gradient-to-br from-yellow-200 to-yellow-300 text-gray-800",
        4: "bg-gradient-to-br from-yellow-300 to-yellow-400 text-gray-800",
        8: "bg-gradient-to-br from-orange-400 to-orange-500 text-white",
        16: "bg-gradient-to-br from-orange-500 to-orange-600 text-white",
        32: "bg-gradient-to-br from-red-400 to-red-500 text-white",
        64: "bg-gradient-to-br from-red-500 to-red-600 text-white",
        128: "bg-gradient-to-br from-yellow-400 to-yellow-500 text-white",
        256: "bg-gradient-to-br from-yellow-500 to-yellow-600 text-white",
        512: "bg-gradient-to-br from-yellow-600 to-yellow-700 text-white",
        1024: "bg-gradient-to-br from-yellow-700 to-yellow-800 text-white",
        2048: "bg-gradient-to-br from-yellow-800 to-yellow-900 text-white",
    };
    return colors[value] || "bg-gradient-to-br from-purple-600 to-purple-700 text-white";
};

export default function Game2048() {
    const [grid, setGrid] = useState(initializeGrid);
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [won, setWon] = useState(false);

    const moveLeft = (grid) => {
        let newGrid = grid.map((row) => {
            let newRow = row.filter((val) => val !== 0);
            for (let i = 0; i < newRow.length - 1; i++) {
                if (newRow[i] === newRow[i + 1]) {
                    newRow[i] *= 2;
                    setScore((prev) => prev + newRow[i]);
                    if (newRow[i] === 2048) setWon(true);
                    newRow[i + 1] = 0;
                }
            }
            newRow = newRow.filter((val) => val !== 0);
            while (newRow.length < GRID_SIZE) {
                newRow.push(0);
            }
            return newRow;
        });
        return newGrid;
    };

    const rotateGrid = (grid) => {
        const newGrid = Array(GRID_SIZE)
            .fill(null)
            .map(() => Array(GRID_SIZE).fill(0));
        for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = 0; j < GRID_SIZE; j++) {
                newGrid[j][GRID_SIZE - 1 - i] = grid[i][j];
            }
        }
        return newGrid;
    };

    const move = useCallback(
        (direction) => {
            if (gameOver) return;

            let newGrid = grid.map((row) => [...row]);
            let rotations = 0;

            if (direction === "up") rotations = 3;
            else if (direction === "right") rotations = 2;
            else if (direction === "down") rotations = 1;

            for (let i = 0; i < rotations; i++) {
                newGrid = rotateGrid(newGrid);
            }

            const movedGrid = moveLeft(newGrid);

            for (let i = 0; i < (4 - rotations) % 4; i++) {
                newGrid = rotateGrid(movedGrid);
            }

            const gridChanged = JSON.stringify(grid) !== JSON.stringify(newGrid);

            if (gridChanged) {
                addRandomTile(newGrid);
                setGrid(newGrid);

                if (!canMove(newGrid)) {
                    setGameOver(true);
                }
            }
        },
        [grid, gameOver]
    );

    const canMove = (grid) => {
        for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = 0; j < GRID_SIZE; j++) {
                if (grid[i][j] === 0) return true;
                if (j < GRID_SIZE - 1 && grid[i][j] === grid[i][j + 1]) return true;
                if (i < GRID_SIZE - 1 && grid[i][j] === grid[i + 1][j]) return true;
            }
        }
        return false;
    };

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
                e.preventDefault();
                const direction = e.key.replace("Arrow", "").toLowerCase();
                move(direction);
            }
        };

        window.addEventListener("keydown", handleKeyPress);
        return () => window.removeEventListener("keydown", handleKeyPress);
    }, [move]);

    useEffect(() => {
        if (score > bestScore) {
            setBestScore(score);
        }
    }, [score, bestScore]);

    const resetGame = () => {
        setGrid(initializeGrid());
        setScore(0);
        setGameOver(false);
        setWon(false);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-4">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent">
                🔢 2048
            </h2>

            {/* Score Board */}
            <div className="flex gap-4 mb-6">
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Score</div>
                    <div className="text-2xl font-bold text-yellow-500">{score}</div>
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Best</div>
                    <div className="text-2xl font-bold text-amber-500">{bestScore}</div>
                </div>
            </div>

            {/* Game Board */}
            <div className="relative bg-[var(--border-color)] p-3 rounded-2xl mb-6">
                <div className="grid grid-cols-4 gap-3">
                    {grid.map((row, i) =>
                        row.map((value, j) => (
                            <div
                                key={`${i}-${j}`}
                                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center font-bold text-xl sm:text-2xl transition-all duration-200 ${getTileColor(
                                    value
                                )} ${value !== 0 ? "animate-fadeIn" : ""}`}
                            >
                                {value !== 0 && value}
                            </div>
                        ))
                    )}
                </div>

                {/* Game Over Overlay */}
                {gameOver && (
                    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center rounded-2xl animate-fadeIn">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-red-500 mb-4">Game Over!</p>
                            <p className="text-xl text-white mb-4">Final Score: {score}</p>
                            <button onClick={resetGame} className="btn-primary">
                                Try Again
                            </button>
                        </div>
                    </div>
                )}

                {/* Win Overlay */}
                {won && !gameOver && (
                    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center rounded-2xl animate-fadeIn">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-yellow-500 mb-4">🎉 You Win!</p>
                            <p className="text-xl text-white mb-4">You reached 2048!</p>
                            <div className="flex gap-4">
                                <button onClick={() => setWon(false)} className="btn-primary">
                                    Keep Playing
                                </button>
                                <button
                                    onClick={resetGame}
                                    className="px-6 py-3 rounded-lg bg-[var(--card-bg)] border border-white hover:bg-white hover:text-black transition-all duration-300 font-semibold text-white"
                                >
                                    New Game
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Instructions */}
            <div className="text-center mb-4">
                <button onClick={resetGame} className="btn-primary mb-4">
                    New Game
                </button>
                <p className="opacity-70 text-sm">
                    Use arrow keys to move tiles • Combine tiles with same numbers to reach 2048!
                </p>
            </div>
        </div>
    );
}
