// src/components/matches/MatchList.js
import MatchCard from './MatchCard';

export default function MatchList({ matches, title, emptyMessage }) {
  if (!matches || matches.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🏏</div>
        <h3 className="text-xl font-semibold text-gray-400 mb-2">
          {emptyMessage || 'No matches available'}
        </h3>
        <p className="text-gray-500">Check back later for upcoming matches</p>
      </div>
    );
  }

  return (
    <div>
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <span className="text-sm text-gray-400">{matches.length} matches</span>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </div>
  );
}