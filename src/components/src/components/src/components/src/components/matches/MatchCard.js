// src/components/matches/MatchCard.js
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { formatCurrency, getTimeRemaining, getSpotsPercentage } from '@/utils/helpers';

export default function MatchCard({ match }) {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(match.startTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(match.startTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [match.startTime]);

  const spotsPercentage = getSpotsPercentage(
    match.megaContest.filledSpots,
    match.megaContest.totalSpots
  );

  return (
    <Link href={`/matches/${match.id}`}>
      <Card hover className="overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-800/50 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="success" size="sm">{match.sport}</Badge>
            <span className="text-xs text-gray-400">{match.matchType}</span>
          </div>
          <div className="flex items-center gap-2">
            {match.status === 'live' ? (
              <Badge variant="live">🔴 LIVE</Badge>
            ) : (
              <div className="flex items-center gap-1.5 text-green-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-semibold">{timeLeft.text}</span>
              </div>
            )}
          </div>
        </div>

        {/* Teams */}
        <div className="p-4">
          <div className="flex items-center justify-between">
            {/* Team 1 */}
            <div className="flex-1 text-center">
              <div className="w-14 h-14 mx-auto mb-2 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center text-2xl shadow-lg">
                {match.team1.logo}
              </div>
              <p className="font-bold text-white">{match.team1.shortName}</p>
              <p className="text-xs text-gray-500">{match.team1.name}</p>
            </div>

            {/* VS */}
            <div className="px-4 text-center">
              <div className="w-10 h-10 mx-auto bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                <span className="text-xs font-bold text-gray-400">VS</span>
              </div>
            </div>

            {/* Team 2 */}
            <div className="flex-1 text-center">
              <div className="w-14 h-14 mx-auto mb-2 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center text-2xl shadow-lg">
                {match.team2.logo}
              </div>
              <p className="font-bold text-white">{match.team2.shortName}</p>
              <p className="text-xs text-gray-500">{match.team2.name}</p>
            </div>
          </div>

          {/* Venue */}
          <div className="mt-3 text-center">
            <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {match.venue}
            </p>
          </div>
        </div>

        {/* Mega Contest Preview */}
        <div className="px-4 pb-4">
          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-xl p-3 border border-purple-500/20">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-xs text-gray-400">Mega Contest</p>
                <p className="text-lg font-bold text-white">
                  {formatCurrency(match.megaContest.prizePool)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Entry</p>
                <p className="text-lg font-bold text-green-400">
                  ₹{match.megaContest.entryFee}
                </p>
              </div>
            </div>
            
            {/* Spots Progress */}
            <div className="mt-2">
              <ProgressBar 
                value={match.megaContest.filledSpots} 
                max={match.megaContest.totalSpots}
                variant="auto"
                size="sm"
              />
              <div className="flex justify-between mt-1.5 text-xs">
                <span className="text-gray-400">
                  {match.megaContest.totalSpots - match.megaContest.filledSpots > 0 
                    ? `${(match.megaContest.totalSpots - match.megaContest.filledSpots).toLocaleString()} spots left`
                    : 'Contest Full'
                  }
                </span>
                <span className="text-gray-400">
                  {match.megaContest.totalSpots.toLocaleString()} spots
                </span>
              </div>
            </div>

            {/* First Prize */}
            <div className="mt-2 pt-2 border-t border-gray-700/50 flex items-center justify-between">
              <span className="text-xs text-gray-400">🏆 1st Prize</span>
              <span className="text-sm font-bold text-yellow-400">
                {formatCurrency(match.megaContest.firstPrize)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-800/50 px-4 py-3 flex items-center justify-between border-t border-gray-700/50">
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span>💰 {formatCurrency(match.totalPrizePool)}</span>
            <span>🎮 {match.totalContests} Contests</span>
          </div>
          <div className="flex items-center gap-1 text-purple-400 text-sm font-medium">
            <span>View All</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Card>
    </Link>
  );
}