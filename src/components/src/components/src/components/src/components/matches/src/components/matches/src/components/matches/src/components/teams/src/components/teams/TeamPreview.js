// src/components/teams/TeamPreview.js
'use client';

import { getRoleShortName } from '@/utils/helpers';
import { TEAM_RULES } from '@/utils/constants';

export default function TeamPreview({ 
  selectedPlayers, 
  captain, 
  viceCaptain,
  maxCredits = 100,
  team1Name,
  team2Name
}) {
  // Calculate statistics
  const usedCredits = selectedPlayers.reduce((sum, p) => sum + p.credits, 0);
  const remainingCredits = maxCredits - usedCredits;
  
  // Count players by role
  const roleCount = {
    'Wicket-Keeper': 0,
    'Batsman': 0,
    'All-Rounder': 0,
    'Bowler': 0
  };
  
  // Count players by team
  const teamCount = {};
  
  selectedPlayers.forEach(player => {
    roleCount[player.role]++;
    teamCount[player.team] = (teamCount[player.team] || 0) + 1;
  });

  return (
    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-4">
      {/* Header Stats */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-gray-400">Players Selected</p>
          <p className="text-2xl font-bold">
            <span className={selectedPlayers.length === 11 ? 'text-green-400' : 'text-white'}>
              {selectedPlayers.length}
            </span>
            <span className="text-gray-500">/11</span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Credits Left</p>
          <p className={`text-2xl font-bold ${remainingCredits < 0 ? 'text-red-400' : 'text-green-400'}`}>
            {remainingCredits.toFixed(1)}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-300 ${
              selectedPlayers.length === 11 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                : 'bg-gradient-to-r from-purple-500 to-blue-500'
            }`}
            style={{ width: `${(selectedPlayers.length / 11) * 100}%` }}
          />
        </div>
      </div>

      {/* Role Requirements */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {Object.entries(TEAM_RULES.ROLES).map(([role, rules]) => {
          const count = roleCount[role];
          const isValid = count >= rules.min && count <= rules.max;
          const isFull = count === rules.max;
          
          return (
            <div 
              key={role}
              className={`
                text-center p-2 rounded-lg border transition-all
                ${isFull 
                  ? 'bg-green-500/10 border-green-500/30' 
                  : isValid 
                    ? 'bg-gray-700/50 border-gray-600' 
                    : 'bg-red-500/10 border-red-500/30'
                }
              `}
            >
              <p className="text-xs text-gray-400 mb-1">{rules.shortName}</p>
              <p className={`text-lg font-bold ${isFull ? 'text-green-400' : 'text-white'}`}>
                {count}
              </p>
              <p className="text-[10px] text-gray-500">({rules.min}-{rules.max})</p>
            </div>
          );
        })}
      </div>

      {/* Team Distribution */}
      <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
        <div className="text-center flex-1">
          <p className="text-xs text-gray-400 mb-1">{team1Name || 'Team 1'}</p>
          <p className="text-xl font-bold text-white">
            {teamCount[team1Name] || 0}
          </p>
        </div>
        <div className="w-px h-10 bg-gray-700" />
        <div className="text-center flex-1">
          <p className="text-xs text-gray-400 mb-1">{team2Name || 'Team 2'}</p>
          <p className="text-xl font-bold text-white">
            {teamCount[team2Name] || 0}
          </p>
        </div>
      </div>

      {/* Captain & Vice-Captain */}
      {(captain || viceCaptain) && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="grid grid-cols-2 gap-3">
            {/* Captain */}
            <div className={`
              p-3 rounded-lg border
              ${captain 
                ? 'bg-yellow-500/10 border-yellow-500/30' 
                : 'bg-gray-700/30 border-gray-600 border-dashed'
              }
            `}>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-5 h-5 bg-yellow-500 rounded-full text-xs font-bold flex items-center justify-center text-black">
                  C
                </span>
                <span className="text-xs text-gray-400">Captain (2x)</span>
              </div>
              {captain ? (
                <p className="font-semibold text-white truncate">{captain.name}</p>
              ) : (
                <p className="text-sm text-gray-500">Select Captain</p>
              )}
            </div>

            {/* Vice-Captain */}
            <div className={`
              p-3 rounded-lg border
              ${viceCaptain 
                ? 'bg-purple-500/10 border-purple-500/30' 
                : 'bg-gray-700/30 border-gray-600 border-dashed'
              }
            `}>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-5 h-5 bg-purple-500 rounded-full text-xs font-bold flex items-center justify-center text-white">
                  VC
                </span>
                <span className="text-xs text-gray-400">Vice-Capt (1.5x)</span>
              </div>
              {viceCaptain ? (
                <p className="font-semibold text-white truncate">{viceCaptain.name}</p>
              ) : (
                <p className="text-sm text-gray-500">Select Vice-Captain</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}