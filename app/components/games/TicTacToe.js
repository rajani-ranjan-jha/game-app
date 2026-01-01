"use client";

import { useState } from "react";

export default function TicTacToe() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

    const winner = calculateWinner(board);
    const isBoardFull = board.every((cell) => cell !== null);

    const handleClick = (index) => {
        if (board[index] || winner) return;

        const newBoard = [...board];
        newBoard[index] = isXNext ? "X" : "O";
        setBoard(newBoard);
        setIsXNext(!isXNext);

        const gameWinner = calculateWinner(newBoard);
        if (gameWinner) {
            setScores((prev) => ({ ...prev, [gameWinner]: prev[gameWinner] + 1 }));
        } else if (newBoard.every((cell) => cell !== null)) {
            setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
        }
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
    };

    const resetScores = () => {
        setScores({ X: 0, O: 0, draws: 0 });
        resetGame();
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-4">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Tic-Tac-Toe
            </h2>

            {/* Score Board */}
            <div className="flex gap-4 mb-6">
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Player X</div>
                    <div className="text-2xl font-bold text-blue-500">{scores.X}</div>
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Draws</div>
                    <div className="text-2xl font-bold text-gray-500">{scores.draws}</div>
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Player O</div>
                    <div className="text-2xl font-bold text-purple-500">{scores.O}</div>
                </div>
            </div>

            {/* Status */}
            <div className="mb-6 text-xl font-semibold h-8">
                {winner ? (
                    <span className="text-green-500 animate-pulse-custom">
                        🎉 Player {winner} Wins!
                    </span>
                ) : isBoardFull ? (
                    <span className="text-yellow-500">It's a Draw!</span>
                ) : (
                    <span>
                        Next Player:{" "}
                        <span className={isXNext ? "text-blue-500" : "text-purple-500"}>
                            {isXNext ? "X" : "O"}
                        </span>
                    </span>
                )}
            </div>

            {/* Game Board */}
            <div className="grid grid-cols-3 gap-3 mb-6">
                {board.map((cell, index) => (
                    <button
                        key={index}
                        onClick={() => handleClick(index)}
                        className={`w-20 h-20 sm:w-24 sm:h-24 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-xl text-4xl font-bold transition-all duration-200 hover:scale-105 hover:border-[var(--accent)] ${cell ? "cursor-not-allowed" : "cursor-pointer hover:bg-[var(--accent)] hover:bg-opacity-10"
                            }`}
                        disabled={!!cell || !!winner}
                    >
                        <span
                            className={`${cell === "X"
                                    ? "text-blue-500 animate-fadeIn"
                                    : cell === "O"
                                        ? "text-purple-500 animate-fadeIn"
                                        : ""
                                }`}
                        >
                            {cell}
                        </span>
                    </button>
                ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
                <button
                    onClick={resetGame}
                    className="btn-primary"
                >
                    New Game
                </button>
                <button
                    onClick={resetScores}
                    className="px-6 py-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent)] transition-all duration-300 font-semibold"
                >
                    Reset Scores
                </button>
            </div>
        </div>
    );
}

function calculateWinner(board) {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}
