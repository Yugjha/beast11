// src/data/contests.js

export const sampleContests = {
  "match_001": [
    {
      id: "c001",
      name: "Mega Contest",
      type: "mega",
      entryFee: 49,
      prizePool: 500000,
      totalSpots: 100000,
      filledSpots: 75000,
      firstPrize: 100000,
      winnerPercentage: 50,
      isGuaranteed: true,
      maxTeamsPerUser: 10,
      prizeBreakup: [
        { rank: "1", prize: 100000 },
        { rank: "2", prize: 50000 },
        { rank: "3", prize: 25000 },
        { rank: "4-10", prize: 10000 },
        { rank: "11-100", prize: 5000 },
        { rank: "101-1000", prize: 1000 },
        { rank: "1001-10000", prize: 200 },
        { rank: "10001-50000", prize: 100 }
      ]
    },
    {
      id: "c002",
      name: "Head to Head",
      type: "h2h",
      entryFee: 99,
      prizePool: 180,
      totalSpots: 2,
      filledSpots: 1,
      firstPrize: 180,
      winnerPercentage: 50,
      isGuaranteed: false,
      maxTeamsPerUser: 1,
      prizeBreakup: [
        { rank: "1", prize: 180 }
      ]
    },
    {
      id: "c003",
      name: "Winner Takes All",
      type: "winner",
      entryFee: 199,
      prizePool: 19900,
      totalSpots: 100,
      filledSpots: 67,
      firstPrize: 19900,
      winnerPercentage: 1,
      isGuaranteed: true,
      maxTeamsPerUser: 5,
      prizeBreakup: [
        { rank: "1", prize: 19900 }
      ]
    },
    {
      id: "c004",
      name: "Practice Contest",
      type: "practice",
      entryFee: 0,
      prizePool: 0,
      totalSpots: 1000000,
      filledSpots: 234567,
      firstPrize: 0,
      winnerPercentage: 100,
      isGuaranteed: true,
      maxTeamsPerUser: 20,
      prizeBreakup: []
    },
    {
      id: "c005",
      name: "Small League",
      type: "small",
      entryFee: 19,
      prizePool: 950,
      totalSpots: 50,
      filledSpots: 34,
      firstPrize: 450,
      winnerPercentage: 30,
      isGuaranteed: false,
      maxTeamsPerUser: 3,
      prizeBreakup: [
        { rank: "1", prize: 450 },
        { rank: "2", prize: 250 },
        { rank: "3-5", prize: 100 },
        { rank: "6-15", prize: 50 }
      ]
    },
    {
      id: "c006",
      name: "Grand League",
      type: "grand",
      entryFee: 499,
      prizePool: 2500000,
      totalSpots: 50000,
      filledSpots: 32000,
      firstPrize: 500000,
      winnerPercentage: 40,
      isGuaranteed: true,
      maxTeamsPerUser: 15,
      prizeBreakup: [
        { rank: "1", prize: 500000 },
        { rank: "2", prize: 250000 },
        { rank: "3", prize: 125000 },
        { rank: "4-5", prize: 75000 },
        { rank: "6-10", prize: 50000 },
        { rank: "11-50", prize: 25000 },
        { rank: "51-100", prize: 10000 },
        { rank: "101-500", prize: 5000 },
        { rank: "501-1000", prize: 2500 },
        { rank: "1001-5000", prize: 1000 },
        { rank: "5001-20000", prize: 500 }
      ]
    }
  ]
};

export const getContestsByMatchId = (matchId) => {
  return sampleContests[matchId] || [];
};

export const getContestById = (matchId, contestId) => {
  const contests = sampleContests[matchId] || [];
  return contests.find(c => c.id === contestId);
};

export const getContestsByType = (matchId, type) => {
  const contests = sampleContests[matchId] || [];
  return contests.filter(c => c.type === type);
};

export const getFreeContests = (matchId) => {
  const contests = sampleContests[matchId] || [];
  return contests.filter(c => c.entryFee === 0);
};

export const getPaidContests = (matchId) => {
  const contests = sampleContests[matchId] || [];
  return contests.filter(c => c.entryFee > 0);
};