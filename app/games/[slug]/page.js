import { games } from "../../../lib/games";
import BackButton from "../../components/BackButton";
import TicTacToe from "../../components/games/TicTacToe";
import RockPaperScissors from "../../components/games/RockPaperScissors";
import ZipGame from "../../components/games/ZipGame";
import MemoryCard from "../../components/games/MemoryCard";
import Snake from "../../components/games/Snake";
import Game2048 from "../../components/games/Game2048";

// Map slugs to components
const gameComponents = {
    "tic-tac-toe": TicTacToe,
    "rock-paper-scissors": RockPaperScissors,
    "zip-game": ZipGame,
    "memory-cards": MemoryCard,
    snake: Snake,
    "2048": Game2048,
};

export function generateStaticParams() {
    return games.map((game) => ({
        slug: game.slug,
    }));
}

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const game = games.find((g) => g.slug === resolvedParams.slug);

    return {
        title: game ? `${game.title} - Game Hub` : "Game Not Found",
        description: game ? game.description : "Game not found",
    };
}

export default async function GamePage({ params }) {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    const game = games.find((g) => g.slug === slug);

    if (!game) {
        return (
            <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
                    <p className="mb-4 opacity-70">Looking for: {slug}</p>
                    <BackButton />
                </div>
            </div>
        );
    }

    const GameComponent = gameComponents[slug];

    if (!GameComponent) {
        return (
            <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Game Component Not Found</h1>
                    <p className="mb-4 opacity-70">Game: {game.title}</p>
                    <BackButton />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--background)] py-8 px-4">
            <div className="max-w-4xl mx-auto">
                <BackButton />
                <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 animate-fadeIn">
                    <GameComponent />
                </div>
            </div>
        </div>
    );
}
