// src/data/matches.js

export const sampleMatches = [
  {
    id: "match_001",
    team1: {
      name: "India",
      shortName: "IND",
      logo: "🇮🇳",
      color: "#138808"
    },
    team2: {
      name: "Australia",
      shortName: "AUS",
      logo: "🇦🇺",
      color: "#FFCD00"
    },
    sport: "Cricket",
    matchType: "T20",
    series: "Border-Gavaskar Trophy 2024",
    venue: "Melbourne Cricket Ground",
    startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
    status: "upcoming",
    totalPrizePool: 1000000,
    totalContests: 15,
    totalTeams: 125000,
    entryFees: [49, 99, 199, 499],
    megaContest: {
      prizePool: 500000,
      entryFee: 49,
      totalSpots: 100000,
      filledSpots: 75000,
      firstPrize: 100000
    }
  },
  {
    id: "match_002",
    team1: {
      name: "Mumbai Indians",
      shortName: "MI",
      logo: "🔵",
      color: "#004BA0"
    },
    team2: {
      name: "Chennai Super Kings",
      shortName: "CSK",
      logo: "🟡",
      color: "#FCCA06"
    },
    sport: "Cricket",
    matchType: "T20",
    series: "Indian Premier League 2024",
    venue: "Wankhede Stadium, Mumbai",
    startTime: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(), // 5 hours from now
    status: "upcoming",
    totalPrizePool: 2000000,
    totalContests: 25,
    totalTeams: 250000,
    entryFees: [19, 49, 99, 299],
    megaContest: {
      prizePool: 1000000,
      entryFee: 49,
      totalSpots: 200000,
      filledSpots: 180000,
      firstPrize: 250000
    }
  },
  {
    id: "match_003",
    team1: {
      name: "Royal Challengers Bangalore",
      shortName: "RCB",
      logo: "🔴",
      color: "#EC1C24"
    },
    team2: {
      name: "Kolkata Knight Riders",
      shortName: "KKR",
      logo: "🟣",
      color: "#3A225D"
    },
    sport: "Cricket",
    matchType: "T20",
    series: "Indian Premier League 2024",
    venue: "M. Chinnaswamy Stadium, Bangalore",
    startTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    status: "upcoming",
    totalPrizePool: 1500000,
    totalContests: 20,
    totalTeams: 175000,
    entryFees: [29, 59, 149, 399],
    megaContest: {
      prizePool: 750000,
      entryFee: 29,
      totalSpots: 150000,
      filledSpots: 95000,
      firstPrize: 150000
    }
  },
  {
    id: "match_004",
    team1: {
      name: "Delhi Capitals",
      shortName: "DC",
      logo: "🔷",
      color: "#282968"
    },
    team2: {
      name: "Rajasthan Royals",
      shortName: "RR",
      logo: "💗",
      color: "#EA1A85"
    },
    sport: "Cricket",
    matchType: "T20",
    series: "Indian Premier League 2024",
    venue: "Arun Jaitley Stadium, Delhi",
    startTime: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(), // Day after tomorrow
    status: "upcoming",
    totalPrizePool: 1200000,
    totalContests: 18,
    totalTeams: 140000,
    entryFees: [39, 79, 179, 449],
    megaContest: {
      prizePool: 600000,
      entryFee: 39,
      totalSpots: 120000,
      filledSpots: 45000,
      firstPrize: 120000
    }
  }
];

export const getMatchById = (id) => {
  return sampleMatches.find(match => match.id === id);
};

export const getUpcomingMatches = () => {
  return sampleMatches.filter(match => match.status === "upcoming");
};

export const getLiveMatches = () => {
  return sampleMatches.filter(match => match.status === "live");
};

export const getCompletedMatches = () => {
  return sampleMatches.filter(match => match.status === "completed");
};