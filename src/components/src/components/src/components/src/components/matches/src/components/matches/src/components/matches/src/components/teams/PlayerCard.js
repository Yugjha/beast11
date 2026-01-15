// src/components/teams/PlayerCard.js
'use client';

import { getRoleShortName, getRoleColor, getRoleBgColor } from '@/utils/helpers';

export default function PlayerCard({ 
  player, 
  isSelected = false, 
  isCaptain = false,
  isViceCaptain = false,
  onSelect,
  onCaptainSelect,
  onViceCaptainSelect,
  selectionMode = 'player', // 'player' | 'captain'
  disabled = false,
  showStats = true
}) {
  const handleClick = () => {
    if (disabled) return;
    
    if (selectionMode === 'player') {
      onSelect?.(player);
    }
  };

  const handleCaptainClick = (e) => {
    e.stopPropagation();
    onCaptainSelect?.(player);
  };

  const handleViceCaptainClick = (e) => {
    e.stopPropagation();
    onViceCaptainSelect?.(player);
  };

  return (
    <div
      onClick={handleClick}
      className={`
        relative p-4 rounded-xl transition-all duration-200 cursor-pointer
        ${isSelected 
          ? 'bg-gradient-to-r from-green-900/40 to-emerald-900/40 border-2 border-green-500 shadow-lg shadow-green-500/20' 
          : 'bg-gray-800/50 border border-gray-700 hover:border-gray-600 hover:bg-gray-800'
        }
        ${disabled && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      )}

      {/* Captain/Vice-Captain Badge */}
      {(isCaptain || isViceCaptain) && (
        <div className={`
          absolute top-2 left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
          ${isCaptain 
            ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
          }
        `}>
          {isCaptain ? 'C' : 'VC'}
        </div>
      )}

      <div className="flex items-center gap-4">
        {/* Player Image */}
        <div className="relative">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center text-2xl
            bg-gradient-to-br from-gray-600 to-gray-700 border-2
            ${isSelected ? 'border-green-500' : 'border-gray-600'}
          `}>
            👤
          </div>
          {/* Team Badge */}
          <div className={`
            absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded text-[10px] font-bold
            ${player.teamShortName === 'IND' ? 'bg-blue-600' : 'bg-yellow-600'}
          `}>
            {player.teamShortName}
          </div>
        </div>

        {/* Player Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-white truncate">{player.name}</h3>
            {player.isPlaying && (
              <span className="w-2 h-2 bg-green-500 rounded-full" title="Playing"></span>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <span className={`
              px-2 py-0.5 rounded text-xs font-medium
              ${getRoleBgColor(player.role)} ${getRoleColor(player.role)}
            `}>
              {getRoleShortName(player.role)}
            </span>
            <span className="text-xs text-gray-500">{player.team}</span>
          </div>

          {/* Stats */}
          {showStats && player.stats && (
            <div className="mt-2 flex gap-3 text-xs text-gray-400">
              {player.role === 'Bowler' ? (
                <>
                  <span>Wkts: {player.stats.wickets}</span>
                  <span>Eco: {player.stats.economy}</span>
                </>
              ) : (
                <>
                  <span>Runs: {player.stats.runs}</span>
                  <span>SR: {player.stats.strikeRate}</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Credits & Actions */}
        <div className="text-right">
          <div className="mb-2">
            <p className="text-xs text-gray-400">Credits</p>
            <p className="text-lg font-bold text-green-400">{player.credits}</p>
          </div>

          {/* Captain/VC Selection (shown in captain mode) */}
          {selectionMode === 'captain' && isSelected && (
            <div className="flex gap-1">
              <button
                onClick={handleCaptainClick}
                className={`
                  w-8 h-8 rounded-full text-xs font-bold transition-all
                  ${isCaptain 
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }
                `}
              >
                C
              </button>
              <button
                onClick={handleViceCaptainClick}
                className={`
                  w-8 h-8 rounded-full text-xs font-bold transition-all
                  ${isViceCaptain 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }
                `}
              >
                VC
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recent Form */}
      {showStats && player.recentForm && (
        <div className="mt-3 pt-3 border-t border-gray-700/50">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Recent Form</span>
            <div className="flex gap-1">
              {player.recentForm.slice(0, 5).map((score, idx) => (
                <span 
                  key={idx}
                  className={`
                    w-6 h-6 rounded text-xs font-medium flex items-center justify-center
                    ${score >= 50 ? 'bg-green-500/20 text-green-400' : 
                      score >= 30 ? 'bg-yellow-500/20 text-yellow-400' : 
                      'bg-gray-700 text-gray-400'}
                  `}
                >
                  {score}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}