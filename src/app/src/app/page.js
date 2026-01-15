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
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-purple-500 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Cricket</span>
              <span className="text-green-400 text-sm">2h 30m</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="text-3xl mb-1">🇮🇳</div>
                <p className="font-bold">IND</p>
              </div>
              <div className="text-gray-500 text-sm">VS</div>
              <div className="text-center">
                <div className="text-3xl mb-1">🇦🇺</div>
                <p className="font-bold">AUS</p>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-700 flex justify-between text-sm">
              <span className="text-gray-400">💰 ₹5 Lakhs</span>
              <span className="text-purple-400">Join Now →</span>
            </div>
          </div>

          {/* Match Card 2 */}
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-purple-500 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Cricket</span>
              <span className="text-green-400 text-sm">5h 00m</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="text-3xl mb-1">🔵</div>
                <p className="font-bold">MI</p>
              </div>
              <div className="text-gray-500 text-sm">VS</div>
              <div className="text-center">
                <div className="text-3xl mb-1">🟡</div>
                <p className="font-bold">CSK</p>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-700 flex justify-between text-sm">
              <span className="text-gray-400">💰 ₹10 Lakhs</span>
              <span className="text-purple-400">Join Now →</span>
            </div>
          </div>
        </div>
      </div>

      {/* How to Play Section */}
      <div className="max-w-4xl mx-auto mt-12">
        <h2 className="text-xl font-bold mb-6 text-center">How to Play?</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { step: 1, icon: '🏏', title: 'Select Match' },
            { step: 2, icon: '👥', title: 'Create Team' },
            { step: 3, icon: '🎯', title: 'Join Contest' },
            { step: 4, icon: '🏆', title: 'Win Prizes' }
          ].map((item) => (
            <div key={item.step} className="text-center p-4 bg-gray-800/50 rounded-xl">
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="font-medium text-sm">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}