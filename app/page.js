import GameCard from "./components/GameCard";
import { games } from "../lib/games";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            🎮 Game Hub
          </h1>
          <p className="text-xl text-[var(--foreground)] opacity-70">
            Choose your favorite game and start playing!
          </p>
        </div>

        {/* Game Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {games.map((game, index) => (
            <div
              key={game.id}
              className=" delay-200 transition-all duration-500"
            >
              <GameCard game={game} />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-[var(--foreground)] opacity-50">
          <p>Built with Next.js • More games coming soon!</p>
        </div>
      </div>
    </div>
  );
}

