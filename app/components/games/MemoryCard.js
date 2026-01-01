"use client";

import { useState, useEffect } from "react";

const EMOJIS = ["🎮", "🎯", "🎨", "🎭", "🎪", "🎸", "🎺", "🎻", "🎲", "🎰", "🏀", "⚽", "🏈", "⚾", "🎾", "🏐"];

export default function MemoryCard() {
    const [difficulty, setDifficulty] = useState(null);
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [gameWon, setGameWon] = useState(false);

    useEffect(() => {
        let interval;
        if (isRunning && !gameWon) {
            interval = setInterval(() => {
                setTime((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning, gameWon]);

    useEffect(() => {
        if (matched.length > 0 && matched.length === cards.length) {
            setGameWon(true);
            setIsRunning(false);
        }
    }, [matched, cards]);

    const startGame = (level) => {
        const gridSize = level === "easy" ? 8 : level === "medium" ? 12 : 16;
        const selectedEmojis = EMOJIS.slice(0, gridSize / 2);
        const cardPairs = [...selectedEmojis, ...selectedEmojis];
        const shuffled = cardPairs.sort(() => Math.random() - 0.5);

        setDifficulty(level);
        setCards(shuffled.map((emoji, index) => ({ id: index, emoji })));
        setFlipped([]);
        setMatched([]);
        setMoves(0);
        setTime(0);
        setIsRunning(true);
        setGameWon(false);
    };

    const handleCardClick = (index) => {
        if (
            flipped.length === 2 ||
            flipped.includes(index) ||
            matched.includes(index)
        ) {
            return;
        }

        const newFlipped = [...flipped, index];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setMoves((prev) => prev + 1);
            const [first, second] = newFlipped;

            if (cards[first].emoji === cards[second].emoji) {
                setMatched([...matched, first, second]);
                setFlipped([]);
            } else {
                setTimeout(() => {
                    setFlipped([]);
                }, 1000);
            }
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-4">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">
                🃏 Memory Cards
            </h2>

            {!difficulty ? (
                <div className="text-center">
                    <p className="text-xl mb-6 opacity-70">Choose your difficulty level:</p>
                    <div className="flex flex-col gap-4">
                        <button onClick={() => startGame("easy")} className="btn-primary w-64">
                            Easy (4x2)
                        </button>
                        <button onClick={() => startGame("medium")} className="btn-primary w-64">
                            Medium (4x3)
                        </button>
                        <button onClick={() => startGame("hard")} className="btn-primary w-64">
                            Hard (4x4)
                        </button>
                    </div>
                </div>
            ) : (
                <div className="w-full max-w-2xl">
                    {/* Game Stats */}
                    <div className="flex justify-center gap-4 mb-6">
                        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                            <div className="text-sm opacity-70">Moves</div>
                            <div className="text-2xl font-bold text-pink-500">{moves}</div>
                        </div>
                        <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                            <div className="text-sm opacity-70">Time</div>
                            <div className="text-2xl font-bold text-purple-500">{formatTime(time)}</div>
                        </div>
                    </div>

                    {/* Game Won Message */}
                    {gameWon && (
                        <div className="text-center mb-6 animate-fadeIn">
                            <p className="text-2xl font-bold text-green-500 mb-2">
                                🎉 Congratulations! You Won!
                            </p>
                            <p className="opacity-70">
                                Completed in {moves} moves and {formatTime(time)}
                            </p>
                        </div>
                    )}

                    {/* Card Grid */}
                    <div
                        className={`grid gap-3 mb-6 ${difficulty === "easy"
                                ? "grid-cols-4"
                                : difficulty === "medium"
                                    ? "grid-cols-4"
                                    : "grid-cols-4"
                            }`}
                    >
                        {cards.map((card, index) => (
                            <button
                                key={card.id}
                                onClick={() => handleCardClick(index)}
                                className={`aspect-square rounded-xl text-4xl sm:text-5xl font-bold transition-all duration-300 ${flipped.includes(index) || matched.includes(index)
                                        ? "bg-gradient-to-br from-pink-500 to-rose-600 scale-105"
                                        : "bg-[var(--card-bg)] border-2 border-[var(--border-color)] hover:scale-105 hover:border-[var(--accent)]"
                                    } ${matched.includes(index) ? "opacity-50" : ""}`}
                                disabled={flipped.includes(index) || matched.includes(index)}
                            >
                                {flipped.includes(index) || matched.includes(index) ? (
                                    <span className="animate-fadeIn">{card.emoji}</span>
                                ) : (
                                    "?"
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={() => startGame(difficulty)}
                            className="btn-primary flex-1"
                        >
                            New Game
                        </button>
                        <button
                            onClick={() => setDifficulty(null)}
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
