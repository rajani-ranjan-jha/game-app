// Game configuration and metadata
export const games = [
  {
    id: 1,
    title: "Tic-Tac-Toe",
    slug: "tic-tac-toe",
    description: "Classic 3x3 grid game. Get three in a row to win!",
    emoji: "❌⭕",
    color: "from-blue-500 to-purple-600",
  },
  {
    id: 2,
    title: "Rock Paper Scissors",
    slug: "rock-paper-scissors",
    description: "Challenge the computer in this timeless game of chance!",
    emoji: "✊✋✌️",
    color: "from-green-500 to-teal-600",
  },
  {
    id: 3,
    title: "Zip Game",
    slug: "zip-game",
    description: "Guess the number! Use hints to find the secret number.",
    emoji: "🎯",
    color: "from-orange-500 to-red-600",
  },
  {
    id: 4,
    title: "Memory Cards",
    slug: "memory-cards",
    description: "Match all the pairs! Test your memory skills.",
    emoji: "🃏",
    color: "from-pink-500 to-rose-600",
  },
  {
    id: 5,
    title: "Snake",
    slug: "snake",
    description: "Classic snake game! Eat food and grow longer.",
    emoji: "🐍",
    color: "from-emerald-500 to-green-600",
  },
  {
    id: 6,
    title: "2048",
    slug: "2048",
    description: "Merge tiles to reach 2048! Addictive puzzle game.",
    emoji: "🔢",
    color: "from-yellow-500 to-amber-600",
  },
];

export function getGameBySlug(slug) {
  return games.find((game) => game.slug === slug);
}
