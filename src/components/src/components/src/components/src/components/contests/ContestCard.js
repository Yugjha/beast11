// src/components/contests/ContestCard.js
'use client';

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import Modal from '@/components/ui/Modal';
import { formatCurrency, getSpotsPercentage } from '@/utils/helpers';
import { CONTEST_TYPES } from '@/utils/constants';

export default function ContestCard({ contest, onJoin }) {
  const [showPrizeBreakup, setShowPrizeBreakup] = useState(false);
  
  const spotsLeft = contest.totalSpots - contest.filledSpots;
  const spotsPercentage = getSpotsPercentage(contest.filledSpots, contest.totalSpots);
  const isFull = spotsLeft <= 0;
  const contestType = CONTEST_TYPES[contest.type] || CONTEST_TYPES.small;

  return (
    <>
      <Card className="overflow-hidden">
        {/* Header */}
        <div className={`${contestType.color} px-4 py-2 flex items-center justify-between`}>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{contest.name}</span>
            {contest.isGuaranteed && (
              <Badge variant="warning" size="sm">Guaranteed</Badge>
            )}
          </div>
          {contest.type === 'practice' && (
            <Badge variant="info" size="sm">FREE</Badge>
          )}
        </div>

        {/* Body */}
        <div className="p-4">
          {/* Prize Pool & Entry */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">Prize Pool</p>
              <p className="text-2xl font-bold text-white">
                {contest.entryFee === 0 ? 'FREE' : formatCurrency(contest.prizePool)}
              </p>
            </div>
            <div className="text-right">
              <Button
                variant={isFull ? 'secondary' : 'success'}
                size="md"
                disabled={isFull}
                onClick={() => onJoin?.(contest)}
              >
                {isFull ? 'Full' : contest.entryFee === 0 ? 'FREE' : `₹${contest.entryFee}`}
              </Button>
            </div>
          </div>

          {/* Spots Progress */}
          <div className="mb-4">
            <ProgressBar 
              value={contest.filledSpots} 
              max={contest.totalSpots}
              variant="auto"
              size="md"
            />
            <div className="flex justify-between mt-2 text-sm">
              <span className={`font-medium ${spotsLeft <= 100 ? 'text-red-400' : 'text-gray-400'}`}>
                {spotsLeft > 0 
                  ? `${spotsLeft.toLocaleString()} spots left`
                  : 'Contest Full'
                }
              </span>
              <span className="text-gray-500">
                {contest.totalSpots.toLocaleString()} spots
              </span>
            </div>
          </div>

          {/* Contest Details */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-700">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5">
                <span className="text-yellow-400">🏆</span>
                <span className="text-gray-400">
                  {formatCurrency(contest.firstPrize)}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-green-400">👥</span>
                <span className="text-gray-400">
                  {contest.winnerPercentage}% Winners
                </span>
              </div>
            </div>
            
            {contest.prizeBreakup.length > 0 && (
              <button 
                onClick={() => setShowPrizeBreakup(true)}
                className="text-purple-400 text-sm hover:text-purple-300 transition-colors"
              >
                View Prizes →
              </button>
            )}
          </div>

          {/* Max Teams Info */}
          <div className="mt-3 text-xs text-gray-500 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Max {contest.maxTeamsPerUser} teams allowed per user
          </div>
        </div>
      </Card>

      {/* Prize Breakup Modal */}
      <Modal
        isOpen={showPrizeBreakup}
        onClose={() => setShowPrizeBreakup(false)}
        title={`${contest.name} - Prize Breakup`}
        size="md"
      >
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {contest.prizeBreakup.map((prize, index) => (
            <div 
              key={index}
              className="flex items-center justify-between p-3 bg-gray-800 rounded-lg"
            >
              <div className="flex items-center gap-3">
                {index === 0 && <span className="text-xl">🥇</span>}
                {index === 1 && <span className="text-xl">🥈</span>}
                {index === 2 && <span className="text-xl">🥉</span>}
                {index > 2 && <span className="text-xl">🎖️</span>}
                <span className="font-medium text-white">Rank {prize.rank}</span>
              </div>
              <span className="font-bold text-green-400">
                {formatCurrency(prize.prize)}
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Total Prize Pool</span>
            <span className="font-bold text-white">{formatCurrency(contest.prizePool)}</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-gray-400">Winners</span>
            <span className="font-bold text-green-400">{contest.winnerPercentage}% of participants</span>
          </div>
        </div>
      </Modal>
    </>
  );
}