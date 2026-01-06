import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-sky-100">
      <div className="max-w-2xl text-center space-y-8">
        <h1 className="text-6xl font-bold text-gray-900">
          WTFlight ✈️
        </h1>

        <p className="text-xl text-gray-700">
          Can you guess where flights are headed?
        </p>

        <p className="text-lg text-gray-600">
          Test your aviation knowledge by guessing flight destinations based on their current position,
          flight path, and aircraft information. Challenge yourself in Easy or Hard mode!
        </p>

        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-semibold text-gray-800">How to Play</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold text-blue-600 mb-2">Easy Mode</h3>
              <p className="text-gray-600">Guess the destination country</p>
              <p className="text-sm text-gray-500 mt-2">1000 base points + time bonus</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold text-purple-600 mb-2">Hard Mode</h3>
              <p className="text-gray-600">Guess the exact airport</p>
              <p className="text-sm text-gray-500 mt-2">5000 max points (distance-based)</p>
            </div>
          </div>
        </div>

        <Link
          href="/game"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-12 py-4 rounded-lg transition-colors shadow-lg hover:shadow-xl"
        >
          Start Game
        </Link>

        <div className="text-sm text-gray-500 pt-8">
          <p>5 rounds per game • Distance-based scoring • Time bonuses</p>
        </div>
      </div>
    </main>
  )
}
