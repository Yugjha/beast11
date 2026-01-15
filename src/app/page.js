// src/app/page.js
export default function HomePage() {
  return (
    <div className="min-h-screen p-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          🏏 Welcome to <span className="text-purple-400">Beast11</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Play Fantasy Sports & Win Real Cash!
        </p>
      </div>

      {/* Sample Match Cards */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Upcoming Matches</h2>
        
        <div className="grid gap-4 md:grid-cols-2">
          {/* Match Card 1 */}
          <a href="/matches/match_001" className="block bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-purple-500 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Cricket</span>
              <span className="text-green-400 text-sm">2h 30m</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-center flex-1">
                <div className="text-3xl mb-1">🇮🇳</div>
                <p className="font-bold">IND</p>
              </div>
              <div className="text-gray-500 text-sm px-4">VS</div>
              <div className="text-center flex-1">
                <div className="text-3xl mb-1">🇦🇺</div>
                <p className="font-bold">AUS</p>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-700 flex justify-between text-sm">
              <span className="text-gray-400">💰 ₹5 Lakhs</span>
              <span className="text-purple-400">Join Now →</span>
            </div>
          </a>

          {/* Match Card 2 */}
          <a href="/matches/match_002" className="block bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-purple-500 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Cricket</span>
              <span className="text-green-400 text-sm">5h 00m</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-center flex-1">
                <div className="text-3xl mb-1">🔵</div>
                <p className="font-bold">MI</p>
              </div>
              <div className="text-gray-500 text-sm px-4">VS</div>
              <div className="text-center flex-1">
                <div className="text-3xl mb-1">🟡</div>
                <p className="font-bold">CSK</p>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-700 flex justify-between text-sm">
              <span className="text-gray-400">💰 ₹10 Lakhs</span>
              <span className="text-purple-400">Join Now →</span>
            </div>
          </a>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 flex gap-4 justify-center">
          <a href="/login" className="px-6 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">
            Login
          </a>
          <a href="/register" className="px-6 py-2 bg-purple-600 rounded-lg hover:bg-purple-700">
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}