"use client";

import { useState } from "react";

const DIFFICULTY_LEVELS = {
    easy: { min: 1, max: 50, label: "Easy (1-50)" },
    medium: { min: 1, max: 100, label: "Medium (1-100)" },
    hard: { min: 1, max: 200, label: "Hard (1-200)" },
};

export default function ZipGame() {
    const [difficulty, setDifficulty] = useState("medium");
    const [targetNumber, setTargetNumber] = useState(null);
    const [guess, setGuess] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [message, setMessage] = useState("");
    const [gameWon, setGameWon] = useState(false);
    const [history, setHistory] = useState([]);

    const startGame = (level) => {
        const { min, max } = DIFFICULTY_LEVELS[level];
        const random = Math.floor(Math.random() * (max - min + 1)) + min;
        setTargetNumber(random);
        setDifficulty(level);
        setAttempts(0);
        setMessage(`I'm thinking of a number between ${min} and ${max}. Can you guess it?`);
        setGameWon(false);
        setHistory([]);
        setGuess("");
    };

    const handleGuess = (e) => {
        e.preventDefault();
        if (!guess || gameWon) return;

        const guessNum = parseInt(guess);
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        if (guessNum === targetNumber) {
            setMessage(`🎉 Congratulations! You found it in ${newAttempts} attempts!`);
            setGameWon(true);
            setHistory([...history, { guess: guessNum, result: "correct" }]);
        } else if (guessNum < targetNumber) {
            setMessage("📈 Too low! Try a higher number.");
            setHistory([...history, { guess: guessNum, result: "low" }]);
        } else {
            setMessage("📉 Too high! Try a lower number.");
            setHistory([...history, { guess: guessNum, result: "high" }]);
        }

        setGuess("");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-4">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                🎯 Zip Game
            </h2>

            {!targetNumber ? (
                <div className="text-center">
                    <p className="text-xl mb-6 opacity-70">Choose your difficulty level:</p>
                    <div className="flex flex-col gap-4">
                        {Object.entries(DIFFICULTY_LEVELS).map(([key, { label }]) => (
                            <button
                                key={key}
                                onClick={() => startGame(key)}
                                className="btn-primary w-64"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="w-full max-w-md">
                    {/* Game Info */}
                    <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-6 mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <div className="text-sm opacity-70">Difficulty</div>
                                <div className="text-lg font-bold capitalize">{difficulty}</div>
                            </div>
                            <div>
                                <div className="text-sm opacity-70">Attempts</div>
                                <div className="text-lg font-bold text-orange-500">{attempts}</div>
                            </div>
                        </div>
                        <div className={`text-center text-lg font-semibold ${gameWon ? "text-green-500" : ""
                            }`}>
                            {message}
                        </div>
                    </div>

                    {/* Guess Form */}
                    {!gameWon && (
                        <form onSubmit={handleGuess} className="mb-6">
                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    value={guess}
                                    onChange={(e) => setGuess(e.target.value)}
                                    placeholder="Enter your guess"
                                    className="flex-1 px-4 py-3 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--accent)] transition-colors"
                                    min={DIFFICULTY_LEVELS[difficulty].min}
                                    max={DIFFICULTY_LEVELS[difficulty].max}
                                />
                                <button
                                    type="submit"
                                    className="btn-primary"
                                >
                                    Guess
                                </button>
                            </div>
                        </form>
                    )}

                    {/* History */}
                    {history.length > 0 && (
                        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-4 mb-6 max-h-48 overflow-y-auto">
                            <h3 className="text-sm font-semibold mb-2 opacity-70">Guess History:</h3>
                            <div className="space-y-1">
                                {history.map((item, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-center gap-2 text-sm ${item.result === "correct"
                                                ? "text-green-500"
                                                : item.result === "low"
                                                    ? "text-blue-500"
                                                    : "text-red-500"
                                            }`}
                                    >
                                        <span className="font-mono">{item.guess}</span>
                                        <span>
                                            {item.result === "correct"
                                                ? "✓ Correct!"
                                                : item.result === "low"
                                                    ? "↑ Too Low"
                                                    : "↓ Too High"}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={() => startGame(difficulty)}
                            className="btn-primary flex-1"
                        >
                            New Game
                        </button>
                        <button
                            onClick={() => setTargetNumber(null)}
                            className="flex-1 px-6 py-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent)] transition-all duration-300 font-semibold"
                        >
                            Change Difficulty
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
