// src/app/(main)/my-contests/page.js
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Tabs from '@/components/ui/Tabs';
import Button from '@/components/ui/Button';

export default function MyContestsPage() {
  // Demo data for user's contests
  const myContests = {
    upcoming: [
      {
        id: 1,
        match: {
          team1: { name: 'India', shortName: 'IND', logo: '🇮🇳' },
          team2: { name: 'Australia', shortName: 'AUS', logo: '🇦🇺' },
          startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()
        },
        contest: {
          name: 'Mega Contest',
          entryFee: 49,
          prizePool: 500000,
          rank: null
        },
        teams: [
          { id: 't1', name: 'Team 1', captain: 'Virat Kohli', viceCaptain: 'Pat Cummins' }
        ]
      },
      {
        id: 2,
        match: {
          team1: { name: 'Mumbai Indians', shortName: 'MI', logo: '🔵' },
          team2: { name: 'Chennai Super Kings', shortName: 'CSK', logo: '🟡' },
          startTime: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString()
        },
        contest: {
          name: 'Head to Head',
          entryFee: 99,
          prizePool: 180,
          rank: null
        },
        teams: [
          { id: 't2', name: 'Team 1', captain: 'Rohit Sharma', viceCaptain: 'MS Dhoni' }
        ]
      }
    ],
    live: [
      {
        id: 3,
        match: {
          team1: { name: 'RCB', shortName: 'RCB', logo: '🔴' },
          team2: { name: 'KKR', shortName: 'KKR', logo: '🟣' },
          status: 'live',
          score: { team1: '156/4', team2: '89/3', overs: '12.4' }
        },
        contest: {
          name: 'Grand League',
          entryFee: 199,
          prizePool: 1000000,
          rank: 1250,
          totalParticipants: 50000
        },
        teams: [
          { id: 't3', name: 'Team 1', points: 245.5, captain: 'Virat Kohli', viceCaptain: 'Andre Russell' }
        ]
      }
    ],
    completed: [
      {
        id: 4,
        match: {
          team1: { name: 'DC', shortName: 'DC', logo: '🔷' },
          team2: { name: 'RR', shortName: 'RR', logo: '💗' },
          result: 'DC won by 5 wickets'
        },
        contest: {
          name: 'Mega Contest',
          entryFee: 49,
          prizePool: 500000,
          rank: 156,
          totalParticipants: 100000,
          won: 500
        },
        teams: [
          { id: 't4', name: 'Team 1', points: 389.5, captain: 'Rishabh Pant', viceCaptain: 'Jos Buttler' }
        ]
      },
      {
        id: 5,
        match: {
          team1: { name: 'GT', shortName: 'GT', logo: '🔶' },
          team2: { name: 'LSG', shortName: 'LSG', logo: '🩵' },
          result: 'LSG won by 8 runs'
        },
        contest: {
          name: 'Small League',
          entryFee: 19,
          prizePool: 950,
          rank: 8,
          totalParticipants: 50,
          won: 100
        },
        teams: [
          { id: 't5', name: 'Team 1', points: 312.0, captain: 'Shubman Gill', viceCaptain: 'KL Rahul' }
        ]
      }
    ]
  };

  const tabs = [
    {
      label: 'Upcoming',
      count: myContests.upcoming.length,
      content: <ContestsList contests={myContests.upcoming} type="upcoming" />
    },
    {
      label: 'Live',
      icon: '🔴',
      count: myContests.live.length,
      content: <ContestsList contests={myContests.live} type="live" />
    },
    {
      label: 'Completed',
      count: myContests.completed.length,
      content: <ContestsList contests={myContests.completed} type="completed" />
    }
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-purple-900/30 to-gray-950 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-white">My Contests</h1>
          <p className="text-gray-400">Track your contests and winnings</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Tabs tabs={tabs} defaultTab={0} />
      </div>
    </div>
  );
}

function ContestsList({ contests, type }) {
  if (contests.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">
          {type === 'upcoming' ? '🎮' : type === 'live' ? '📺' : '🏆'}
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">
          No {type} contests
        </h3>
        <p className="text-gray-400 mb-6">
          {type === 'upcoming' 
            ? 'Join a contest to see it here'
            : type === 'live'
              ? 'No live matches right now'
              : 'Your completed contests will appear here'
          }
        </p>
        {type === 'upcoming' && (
          <Link href="/">
            <Button variant="primary">Browse Matches</Button>
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {contests.map((item) => (
        <ContestCard key={item.id} item={item} type={type} />
      ))}
    </div>
  );
}

function ContestCard({ item, type }) {
  const { match, contest, teams } = item;

  return (
    <Card className="overflow-hidden">
      {/* Match Header */}
      <div className="bg-gray-800/50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl">{match.team1.logo}</span>
          <span className="font-medium">{match.team1.shortName}</span>
          <span className="text-gray-500 text-sm">vs</span>
          <span className="font-medium">{match.team2.shortName}</span>
          <span className="text-xl">{match.team2.logo}</span>
        </div>
        {type === 'live' && (
          <Badge variant="live">LIVE</Badge>
        )}
        {type === 'completed' && contest.won > 0 && (
          <Badge variant="success">Won ₹{contest.won}</Badge>
        )}
      </div>

      {/* Live Score */}
      {type === 'live' && match.score && (
        <div className="px-4 py-2 bg-green-900/20 border-y border-green-500/20">
          <div className="flex justify-between text-sm">
            <span className="text-green-400">{match.team1.shortName}: {match.score.team1}</span>
            <span className="text-gray-400">{match.score.overs} overs</span>
            <span className="text-gray-400">{match.team2.shortName}: {match.score.team2}</span>
          </div>
        </div>
      )}

      {/* Completed Result */}
      {type === 'completed' && match.result && (
        <div className="px-4 py-2 bg-gray-800/30 text-center text-sm text-gray-400">
          {match.result}
        </div>
      )}

      {/* Contest Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-semibold text-white">{contest.name}</p>
            <p className="text-sm text-gray-400">Entry: ₹{contest.entryFee}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-green-400">₹{contest.prizePool.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Prize Pool</p>
          </div>
        </div>

        {/* Rank (for live and completed) */}
        {(type === 'live' || type === 'completed') && contest.rank && (
          <div className="flex items-center justify-between bg-gray-800/50 rounded-lg p-3 mb-3">
            <div>
              <p className="text-xs text-gray-400">Your Rank</p>
              <p className="text-xl font-bold text-white">#{contest.rank.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Total</p>
              <p className="text-sm text-gray-300">{contest.totalParticipants.toLocaleString()}</p>
            </div>
            {type === 'live' && (
              <div className="text-right">
                <p className="text-xs text-gray-400">Points</p>
                <p className="text-lg font-bold text-purple-400">{teams[0].points}</p>
              </div>
            )}
          </div>
        )}

        {/* Teams */}
        <div className="space-y-2">
          {teams.map((team) => (
            <div 
              key={team.id}
              className="flex items-center justify-between bg-gray-800/30 rounded-lg p-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-purple-400 font-bold">T1</span>
                </div>
                <div>
                  <p className="font-medium text-white">{team.name}</p>
                  <p className="text-xs text-gray-500">
                    C: {team.captain} | VC: {team.viceCaptain}
                  </p>
                </div>
              </div>
              {team.points && (
                <div className="text-right">
                  <p className="font-bold text-white">{team.points}</p>
                  <p className="text-xs text-gray-500">Points</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="px-4 pb-4">
        {type === 'upcoming' && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" fullWidth>
              Edit Team
            </Button>
            <Button variant="primary" size="sm" fullWidth>
              Join More
            </Button>
          </div>
        )}
        {type === 'live' && (
          <Button variant="success" size="sm" fullWidth>
            View Leaderboard
          </Button>
        )}
        {type === 'completed' && (
          <Button variant="secondary" size="sm" fullWidth>
            View Details
          </Button>
        )}
      </div>
    </Card>
  );
}