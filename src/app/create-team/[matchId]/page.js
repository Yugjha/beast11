// src/app/create-team/[matchId]/page.js
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Tabs from '@/components/ui/Tabs';
import PlayerCard from '@/components/teams/PlayerCard';
import TeamPreview from '@/components/teams/TeamPreview';
import Modal from '@/components/ui/Modal';
import { getMatchById } from '@/data/matches';
import { getPlayersByMatchId } from '@/data/players';
import { 
  calculateTotalCredits, 
  canAddPlayer, 
  validateTeamComposition,
  getRoleShortName 
} from '@/utils/helpers';
import { TEAM_RULES, ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/utils/constants';

export default function CreateTeamPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const matchId = params.matchId;
  const contestId = searchParams.get('contest');

  // State
  const [match, setMatch] = useState(null);
  const [players, setPlayers] = useState([]);
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [captain, setCaptain] = useState(null);
  const [viceCaptain, setViceCaptain] = useState(null);
  const [step, setStep] = useState(1); // 1: Select Players, 2: Select Captain/VC
  const [activeRole, setActiveRole] = useState('all');
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load match and players data
  useEffect(() => {
    const matchData = getMatchById(matchId);
    const playersData = getPlayersByMatchId(matchId);

    if (matchData && playersData.length > 0) {
      setMatch(matchData);
      setPlayers(playersData);
    } else {
      setError('Match or players not found');
    }
    setLoading(false);
  }, [matchId]);

  // Calculated values
  const usedCredits = useMemo(() => 
    calculateTotalCredits(selectedPlayers), [selectedPlayers]);
  
  const remainingCredits = TEAM_RULES.MAX_CREDITS - usedCredits;

  const teamValidation = useMemo(() => 
    validateTeamComposition(selectedPlayers), [selectedPlayers]);

  // Filter players by role
  const filteredPlayers = useMemo(() => {
    if (activeRole === 'all') return players;
    return players.filter(p => p.role === activeRole);
  }, [players, activeRole]);

  // Handlers
  const handlePlayerSelect = (player) => {
    const isSelected = selectedPlayers.find(p => p.id === player.id);

    if (isSelected) {
      // Remove player
      setSelectedPlayers(prev => prev.filter(p => p.id !== player.id));
      if (captain?.id === player.id) setCaptain(null);
      if (viceCaptain?.id === player.id) setViceCaptain(null);
    } else {
      // Add player
      const { canAdd, reason } = canAddPlayer(selectedPlayers, player, TEAM_RULES.MAX_CREDITS);
      if (canAdd) {
        setSelectedPlayers(prev => [...prev, player]);
      } else {
        alert(reason);
      }
    }
  };

  const handleCaptainSelect = (player) => {
    if (viceCaptain?.id === player.id) {
      setViceCaptain(null);
    }
    setCaptain(player);
  };

  const handleViceCaptainSelect = (player) => {
    if (captain?.id === player.id) {
      setCaptain(null);
    }
    setViceCaptain(player);
  };

  const handleContinue = () => {
    if (step === 1) {
      if (selectedPlayers.length !== 11) {
        alert(`Please select exactly 11 players. Currently selected: ${selectedPlayers.length}`);
        return;
      }
      if (!teamValidation.isValid) {
        alert(teamValidation.errors.join('\n'));
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!captain) {
        alert(ERROR_MESSAGES.SELECT_CAPTAIN);
        return;
      }
      if (!viceCaptain) {
        alert(ERROR_MESSAGES.SELECT_VICE_CAPTAIN);
        return;
      }
      // Save team and proceed
      handleSaveTeam();
    }
  };

  const handleSaveTeam = () => {
    // Here you would typically save to database/API
    const teamData = {
      matchId,
      players: selectedPlayers.map(p => p.id),
      captain: captain.id,
      viceCaptain: viceCaptain.id,
      createdAt: new Date().toISOString()
    };

    console.log('Team saved:', teamData);
    alert(SUCCESS_MESSAGES.TEAM_CREATED);

    // Navigate to contest selection or match page
    if (contestId) {
      router.push(`/matches/${matchId}?joined=${contestId}`);
    } else {
      router.push(`/matches/${matchId}?tab=contests`);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else {
      router.back();
    }
  };

  // Role tabs for filtering
  const roleTabs = [
    { label: 'ALL', value: 'all', count: players.length },
    { label: 'WK', value: 'Wicket-Keeper', count: players.filter(p => p.role === 'Wicket-Keeper').length },
    { label: 'BAT', value: 'Batsman', count: players.filter(p => p.role === 'Batsman').length },
    { label: 'AR', value: 'All-Rounder', count: players.filter(p => p.role === 'All-Rounder').length },
    { label: 'BOWL', value: 'Bowler', count: players.filter(p => p.role === 'Bowler').length }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400">Loading players...</p>
        </div>
      </div>
    );
  }

  if (error || !match) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h3 className="text-xl font-semibold text-white mb-2">Error</h3>
          <p className="text-gray-400 mb-4">{error || 'Match not found'}</p>
          <Button variant="primary" onClick={() => router.push('/')}>
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3">
          {/* Top Row */}
          <div className="flex items-center justify-between mb-3">
            <button 
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>{step === 1 ? 'Back' : 'Edit Team'}</span>
            </button>

            <h1 className="text-lg font-bold">
              {step === 1 ? 'Create Team' : 'Choose Captain'}
            </h1>

            <button 
              onClick={() => setShowPreview(true)}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium"
            >
              Preview
            </button>
          </div>

          {/* Match Info */}
          <div className="flex items-center justify-center gap-3 text-sm mb-3">
            <span className="font-semibold">{match.team1.shortName}</span>
            <span className="text-gray-500">vs</span>
            <span className="font-semibold">{match.team2.shortName}</span>
          </div>

          {/* Stats Row */}
          <div className="flex items-center justify-between bg-gray-800/50 rounded-xl p-3">
            <div className="text-center">
              <p className="text-xs text-gray-400">Players</p>
              <p className="text-lg font-bold">
                <span className={selectedPlayers.length === 11 ? 'text-green-400' : 'text-white'}>
                  {selectedPlayers.length}
                </span>
                <span className="text-gray-500">/11</span>
              </p>
            </div>

            {/* Progress Indicators */}
            <div className="flex gap-1">
              {Array.from({ length: 11 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-6 rounded-full transition-all ${
                    i < selectedPlayers.length 
                      ? 'bg-gradient-to-t from-green-600 to-green-400' 
                      : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-400">Credits</p>
              <p className={`text-lg font-bold ${remainingCredits < 0 ? 'text-red-400' : 'text-green-400'}`}>
                {remainingCredits.toFixed(1)}
              </p>
            </div>
          </div>

          {/* Role Requirements (Step 1 only) */}
          {step === 1 && (
            <div className="flex justify-between mt-3 px-2">
              {Object.entries(TEAM_RULES.ROLES).map(([role, rules]) => {
                const count = selectedPlayers.filter(p => p.role === role).length;
                const isValid = count >= rules.min;
                const isFull = count >= rules.max;
                
                return (
                  <div key={role} className="text-center">
                    <p className={`text-xs ${isFull ? 'text-green-400' : isValid ? 'text-gray-400' : 'text-yellow-400'}`}>
                      {rules.shortName}
                    </p>
                    <p className={`font-semibold ${isFull ? 'text-green-400' : 'text-white'}`}>
                      {count}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-4">
        {step === 1 ? (
          <>
            {/* Role Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
              {roleTabs.map((tab) => {
                const selectedCount = selectedPlayers.filter(
                  p => tab.value === 'all' || p.role === tab.value
                ).length;

                return (
                  <button
                    key={tab.value}
                    onClick={() => setActiveRole(tab.value)}
                    className={`
                      flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all
                      ${activeRole === tab.value
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }
                    `}
                  >
                    <span>{tab.label}</span>
                    <span className={`
                      px-1.5 py-0.5 rounded text-xs
                      ${activeRole === tab.value ? 'bg-white/20' : 'bg-gray-700'}
                    `}>
                      {selectedCount}/{tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Team Filter */}
            <div className="flex gap-2 mb-4">
              <button className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
                {match.team1.shortName} ({selectedPlayers.filter(p => p.team === match.team1.name).length})
              </button>
              <button className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
                {match.team2.shortName} ({selectedPlayers.filter(p => p.team === match.team2.name).length})
              </button>
            </div>

            {/* Players List */}
            <div className="space-y-3">
              {filteredPlayers.map((player) => {
                const isSelected = selectedPlayers.some(p => p.id === player.id);
                const { canAdd } = canAddPlayer(selectedPlayers, player, TEAM_RULES.MAX_CREDITS);

                return (
                  <PlayerCard
                    key={player.id}
                    player={player}
                    isSelected={isSelected}
                    onSelect={handlePlayerSelect}
                    disabled={!isSelected && !canAdd}
                    selectionMode="player"
                  />
                );
              })}
            </div>
          </>
        ) : (
          <>
            {/* Captain Selection Instructions */}
            <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-xl p-4 mb-6 border border-purple-500/20">
              <h3 className="font-semibold text-white mb-2">Choose your Captain & Vice-Captain</h3>
              <div className="flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-yellow-500 rounded-full text-xs font-bold flex items-center justify-center text-black">C</span>
                  <span className="text-gray-300">Captain gets <strong className="text-yellow-400">2x</strong> points</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-purple-500 rounded-full text-xs font-bold flex items-center justify-center text-white">VC</span>
                  <span className="text-gray-300">Vice-Captain gets <strong className="text-purple-400">1.5x</strong> points</span>
                </div>
              </div>
            </div>

            {/* Selected Players for Captain Selection */}
            <div className="space-y-3">
              {selectedPlayers.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  isSelected={true}
                  isCaptain={captain?.id === player.id}
                  isViceCaptain={viceCaptain?.id === player.id}
                  onCaptainSelect={handleCaptainSelect}
                  onViceCaptainSelect={handleViceCaptainSelect}
                  selectionMode="captain"
                  showStats={false}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-md border-t border-gray-800 p-4 z-50">
        <div className="max-w-7xl mx-auto">
          {step === 1 ? (
            <Button 
              variant="success" 
              fullWidth 
              size="lg"
              onClick={handleContinue}
              disabled={selectedPlayers.length !== 11 || !teamValidation.isValid}
            >
              {selectedPlayers.length === 11 
                ? 'Continue → Select Captain' 
                : `Select ${11 - selectedPlayers.length} more player${11 - selectedPlayers.length !== 1 ? 's' : ''}`
              }
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button 
                variant="secondary" 
                size="lg"
                onClick={handleBack}
                className="flex-shrink-0"
              >
                ← Back
              </Button>
              <Button 
                variant="success" 
                fullWidth 
                size="lg"
                onClick={handleContinue}
                disabled={!captain || !viceCaptain}
              >
                {captain && viceCaptain 
                  ? '✓ Save Team' 
                  : !captain 
                    ? 'Select Captain' 
                    : 'Select Vice-Captain'
                }
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Team Preview Modal */}
      <Modal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        title="Team Preview"
        size="lg"
      >
        <TeamPreview
          selectedPlayers={selectedPlayers}
          captain={captain}
          viceCaptain={viceCaptain}
          maxCredits={TEAM_RULES.MAX_CREDITS}
          team1Name={match.team1.name}
          team2Name={match.team2.name}
        />
      </Modal>
    </div>
  );
}