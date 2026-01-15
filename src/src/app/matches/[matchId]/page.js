// src/app/matches/[matchId]/page.js
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ContestList from '@/components/contests/ContestList';
import { getMatchById } from '@/data/matches';
import { getContestsByMatchId } from '@/data/contests';
import { getTimeRemaining, formatCurrency } from '@/utils/helpers';

export default function MatchDetailPage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params.matchId;

  const [match, setMatch] = useState(null);
  const [contests, setContests] = useState([]);
  const [timeLeft, setTimeLeft] = useState({ text: '--', expired: false });
  const [activeTab, setActiveTab] = useState('contests');

  useEffect(() => {
    // Fetch match data
    const matchData = getMatchById(matchId);
    if (matchData) {
      setMatch(matchData);
      setTimeLeft(getTimeRemaining(matchData.startTime));
    }

    // Fetch contests
    const contestsData = getContestsByMatchId(matchId);
    setContests(contestsData);
  }, [matchId]);

  useEffect(() => {
    if (!match) return;

    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(match.startTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [match]);

  const handleJoinContest = (contest) => {
    // Navigate to create team page with contest info
    router.push(`/create-team/${matchId}?contest=${contest.id}`);
  };

  const handleCreateTeam = () => {
    router.push(`/create-team/${matchId}`);
  };

  if (!match) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400">Loading match...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Match Header */}
      <div className="bg-gradient-to-b from-purple-900/50 to-gray-950 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Back Button & Match Type */}
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back</span>
            </button>
            <div className="flex items-center gap-2">
              <Badge variant="success">{match.sport}</Badge>
              <Badge variant="primary">{match.matchType}</Badge>
            </div>
          </div>

          {/* Series Name */}
          <p className="text-center text-sm text-gray-400 mb-4">{match.series}</p>

          {/* Teams */}
          <div className="flex items-center justify-center gap-8 md:gap-16">
            {/* Team 1 */}
            <div className="text-center">
              <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-3 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center text-4xl md:text-5xl shadow-xl border-2 border-gray-600">
                {match.team1.logo}
              </div>
              <h2 className="text-lg md:text-xl font-bold text-white">{match.team1.shortName}</h2>
              <p className="text-xs text-gray-500">{match.team1.name}</p>
            </div>

            {/* VS & Timer */}
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-gray-800/80 rounded-full flex items-center justify-center border border-gray-700 mb-2">
                <span className="text-sm font-bold text-gray-400">VS</span>
              </div>
              <div className={`
                px-4 py-2 rounded-lg 
                ${timeLeft.expired 
                  ? 'bg-red-500/20 border border-red-500/30' 
                  : 'bg-green-500/20 border border-green-500/30'
                }
              `}>
                <p className="text-xs text-gray-400 mb-0.5">
                  {timeLeft.expired ? 'Started' : 'Starts In'}
                </p>
                <p className={`text-lg font-bold ${timeLeft.expired ? 'text-red-400' : 'text-green-400'}`}>
                  {timeLeft.text}
                </p>
              </div>
            </div>

            {/* Team 2 */}
            <div className="text-center">
              <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-3 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center text-4xl md:text-5xl shadow-xl border-2 border-gray-600">
                {match.team2.logo}
              </div>
              <h2 className="text-lg md:text-xl font-bold text-white">{match.team2.shortName}</h2>
              <p className="text-xs text-gray-500">{match.team2.name}</p>
            </div>
          </div>

          {/* Venue */}
          <p className="text-center text-sm text-gray-400 mt-4 flex items-center justify-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {match.venue}
          </p>

          {/* Stats Row */}
          <div className="flex justify-center gap-6 md:gap-12 mt-6 pt-6 border-t border-gray-800">
            <div className="text-center">
              <p className="text-xl md:text-2xl font-bold text-white">
                {formatCurrency(match.totalPrizePool)}
              </p>
              <p className="text-xs text-gray-500">Total Prizes</p>
            </div>
            <div className="text-center">
              <p className="text-xl md:text-2xl font-bold text-white">{match.totalContests}</p>
              <p className="text-xs text-gray-500">Contests</p>
            </div>
            <div className="text-center">
              <p className="text-xl md:text-2xl font-bold text-white">
                {(match.totalTeams / 1000).toFixed(0)}K+
              </p>
              <p className="text-xs text-gray-500">Teams</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="sticky top-16 z-40 bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex">
            {['contests', 'my-teams', 'players'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                  flex-1 py-4 text-center font-medium transition-all relative
                  ${activeTab === tab 
                    ? 'text-purple-400' 
                    : 'text-gray-400 hover:text-gray-200'
                  }
                `}
              >
                {tab === 'contests' && '🏆 Contests'}
                {tab === 'my-teams' && '👥 My Teams'}
                {tab === 'players' && '📊 Players'}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'contests' && (
          <ContestList 
            contests={contests} 
            onJoinContest={handleJoinContest}
          />
        )}

        {activeTab === 'my-teams' && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl font-semibold text-white mb-2">No Teams Created</h3>
            <p className="text-gray-400 mb-6">Create your first team to join contests</p>
            <Button variant="primary" onClick={handleCreateTeam}>
              Create Team
            </Button>
          </div>
        )}

        {activeTab === 'players' && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-white mb-2">Player Stats</h3>
            <p className="text-gray-400">Coming soon...</p>
          </div>
        )}
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-md border-t border-gray-800 p-4 md:hidden z-50">
        <Button 
          variant="success" 
          fullWidth 
          size="lg"
          onClick={handleCreateTeam}
        >
          Create Team & Join Contest
        </Button>
      </div>

      {/* Desktop Floating Button */}
      <div className="hidden md:block fixed bottom-8 right-8 z-50">
        <Button 
          variant="success" 
          size="xl"
          onClick={handleCreateTeam}
          className="shadow-xl shadow-green-500/30"
        >
          ✨ Create Team
        </Button>
      </div>
    </div>
  );
}