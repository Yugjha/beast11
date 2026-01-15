// src/components/contests/ContestList.js
'use client';

import ContestCard from './ContestCard';
import Tabs from '@/components/ui/Tabs';

export default function ContestList({ contests, onJoinContest }) {
  // Categorize contests
  const megaContests = contests.filter(c => c.type === 'mega' || c.type === 'grand');
  const h2hContests = contests.filter(c => c.type === 'h2h');
  const winnerContests = contests.filter(c => c.type === 'winner');
  const smallContests = contests.filter(c => c.type === 'small');
  const freeContests = contests.filter(c => c.entryFee === 0);

  const tabs = [
    {
      label: 'All',
      count: contests.length,
      content: (
        <div className="space-y-4">
          {contests.map(contest => (
            <ContestCard 
              key={contest.id} 
              contest={contest} 
              onJoin={onJoinContest}
            />
          ))}
        </div>
      )
    },
    {
      label: 'Mega',
      icon: '💎',
      count: megaContests.length,
      content: (
        <div className="space-y-4">
          {megaContests.length > 0 ? (
            megaContests.map(contest => (
              <ContestCard 
                key={contest.id} 
                contest={contest} 
                onJoin={onJoinContest}
              />
            ))
          ) : (
            <EmptyState message="No mega contests available" />
          )}
        </div>
      )
    },
    {
      label: 'H2H',
      icon: '⚔️',
      count: h2hContests.length,
      content: (
        <div className="space-y-4">
          {h2hContests.length > 0 ? (
            h2hContests.map(contest => (
              <ContestCard 
                key={contest.id} 
                contest={contest} 
                onJoin={onJoinContest}
              />
            ))
          ) : (
            <EmptyState message="No Head to Head contests available" />
          )}
        </div>
      )
    },
    {
      label: 'Winner',
      icon: '🏆',
      count: winnerContests.length,
      content: (
        <div className="space-y-4">
          {winnerContests.length > 0 ? (
            winnerContests.map(contest => (
              <ContestCard 
                key={contest.id} 
                contest={contest} 
                onJoin={onJoinContest}
              />
            ))
          ) : (
            <EmptyState message="No Winner Takes All contests available" />
          )}
        </div>
      )
    },
    {
      label: 'Free',
      icon: '🎁',
      count: freeContests.length,
      content: (
        <div className="space-y-4">
          {freeContests.length > 0 ? (
            freeContests.map(contest => (
              <ContestCard 
                key={contest.id} 
                contest={contest} 
                onJoin={onJoinContest}
              />
            ))
          ) : (
            <EmptyState message="No free contests available" />
          )}
        </div>
      )
    }
  ];

  return (
    <div>
      <Tabs tabs={tabs} defaultTab={0} />
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="text-center py-8">
      <div className="text-4xl mb-3">🏏</div>
      <p className="text-gray-400">{message}</p>
    </div>
  );
}