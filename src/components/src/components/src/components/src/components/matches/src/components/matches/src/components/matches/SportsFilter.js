// src/components/matches/SportsFilter.js
'use client';

import { SPORTS } from '@/utils/constants';

export default function SportsFilter({ activeSport, onSportChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {/* All Sports */}
      <button
        onClick={() => onSportChange('all')}
        className={`
          flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-all
          ${activeSport === 'all'
            ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
            : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }
        `}
      >
        <span>🎯</span>
        <span>All Sports</span>
      </button>

      {/* Individual Sports */}
      {SPORTS.map((sport) => (
        <button
          key={sport.id}
          onClick={() => onSportChange(sport.id)}
          className={`
            flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-all
            ${activeSport === sport.id
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }
          `}
        >
          <span>{sport.icon}</span>
          <span>{sport.name}</span>
        </button>
      ))}
    </div>
  );
}