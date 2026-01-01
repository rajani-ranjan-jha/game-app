"use client";

import Link from "next/link";

export default function GameCard({ game }) {
    return (
        <Link href={`/games/${game.slug}`}>
            <div className="game-card group relative bg-gradient-to-br p-[2px] rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${game.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl`}></div>

                <div className="relative bg-[var(--card-bg)] rounded-2xl p-6 h-full flex flex-col justify-between border border-[var(--border-color)] group-hover:border-transparent">
                    <div>
                        <div className="text-5xl mb-4 group-hover:scale-105 transition-all duration-300 delay-300">
                            {game.emoji}
                        </div>
                        <h3 className="text-2xl font-bold mb-2 text-[var(--foreground)]">
                            {game.title}
                        </h3>
                        <p className="text-[var(--foreground)] opacity-70 text-sm">
                            {game.description}
                        </p>
                    </div>

                    <div className={`mt-4 inline-flex items-center text-sm font-semibold bg-gradient-to-r ${game.color} bg-clip-text text-transparent`}>
                        Play Now →
                    </div>
                </div>
            </div>
        </Link>
    );
}
