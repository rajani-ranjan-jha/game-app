"use client";

import { useState } from "react";

const choices = [
    { name: "Rock", emoji: "✊", beats: "Scissors" },
    { name: "Paper", emoji: "✋", beats: "Rock" },
    { name: "Scissors", emoji: "✌️", beats: "Paper" },
];

export default function RockPaperScissors() {
    const [playerChoice, setPlayerChoice] = useState(null);
    const [computerChoice, setComputerChoice] = useState(null);
    const [result, setResult] = useState(null);
    const [scores, setScores] = useState({ player: 0, computer: 0, draws: 0 });
    const [isAnimating, setIsAnimating] = useState(false);

    const playGame = (choice) => {
        if (isAnimating) return;

        setIsAnimating(true);
        setPlayerChoice(choice);

        // Animate computer choice
        setTimeout(() => {
            const computerPick = choices[Math.floor(Math.random() * choices.length)];
            setComputerChoice(computerPick);

            // Determine winner
            let gameResult;
            if (choice.name === computerPick.name) {
                gameResult = "draw";
                setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
            } else if (choice.beats === computerPick.name) {
                gameResult = "win";
                setScores((prev) => ({ ...prev, player: prev.player + 1 }));
            } else {
                gameResult = "lose";
                setScores((prev) => ({ ...prev, computer: prev.computer + 1 }));
            }
            setResult(gameResult);
            setIsAnimating(false);
        }, 1000);
    };

    const resetGame = () => {
        setPlayerChoice(null);
        setComputerChoice(null);
        setResult(null);
    };

    const resetScores = () => {
        setScores({ player: 0, computer: 0, draws: 0 });
        resetGame();
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[600px] p-4">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-500 to-teal-600 bg-clip-text text-transparent">
                Rock Paper Scissors
            </h2>

            {/* Score Board */}
            <div className="flex gap-4 mb-8">
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">You</div>
                    <div className="text-2xl font-bold text-green-500">{scores.player}</div>
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Draws</div>
                    <div className="text-2xl font-bold text-gray-500">{scores.draws}</div>
                </div>
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg px-6 py-3">
                    <div className="text-sm opacity-70">Computer</div>
                    <div className="text-2xl font-bold text-red-500">{scores.computer}</div>
                </div>
            </div>

            {/* Game Area */}
            <div className="mb-8">
                {!playerChoice ? (
                    <div className="text-center">
                        <p className="text-xl mb-6 opacity-70">Choose your weapon!</p>
                        <div className="flex gap-4">
                            {choices.map((choice) => (
                                <button
                                    key={choice.name}
                                    onClick={() => playGame(choice)}
                                    className="w-24 h-24 sm:w-32 sm:h-32 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-2xl text-5xl sm:text-6xl transition-all duration-300 hover:scale-110 hover:border-[var(--accent)] hover:shadow-lg"
                                >
                                    {choice.emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-8 mb-6">
                            {/* Player Choice */}
                            <div className="text-center">
                                <div className="text-sm opacity-70 mb-2">You</div>
                                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[var(--card-bg)] border-2 border-green-500 rounded-2xl flex items-center justify-center text-5xl sm:text-6xl animate-fadeIn">
                                    {playerChoice.emoji}
                                </div>
                            </div>

                            {/* VS */}
                            <div className="text-3xl font-bold opacity-50">VS</div>

                            {/* Computer Choice */}
                            <div className="text-center">
                                <div className="text-sm opacity-70 mb-2">Computer</div>
                                <div className={`w-24 h-24 sm:w-32 sm:h-32 bg-[var(--card-bg)] border-2 border-red-500 rounded-2xl flex items-center justify-center text-5xl sm:text-6xl ${isAnimating ? "animate-pulse-custom" : "animate-fadeIn"
                                    }`}>
                                    {computerChoice ? computerChoice.emoji : "❓"}
                                </div>
                            </div>
                        </div>

                        {/* Result */}
                        {result && (
                            <div className="mb-6 animate-fadeIn">
                                {result === "win" && (
                                    <p className="text-2xl font-bold text-green-500">🎉 You Win!</p>
                                )}
                                {result === "lose" && (
                                    <p className="text-2xl font-bold text-red-500">😢 You Lose!</p>
                                )}
                                {result === "draw" && (
                                    <p className="text-2xl font-bold text-yellow-500">🤝 It's a Draw!</p>
                                )}
                            </div>
                        )}

                        {/* Play Again Button */}
                        {!isAnimating && (
                            <button
                                onClick={resetGame}
                                className="btn-primary animate-fadeIn"
                            >
                                Play Again
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Reset Scores */}
            {(scores.player > 0 || scores.computer > 0 || scores.draws > 0) && (
                <button
                    onClick={resetScores}
                    className="px-6 py-3 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent)] transition-all duration-300 font-semibold"
                >
                    Reset Scores
                </button>
            )}
        </div>
    );
}
