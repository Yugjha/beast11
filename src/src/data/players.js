// src/data/players.js

export const samplePlayers = {
  // India vs Australia match players
  "match_001": [
    // India Players
    {
      id: "p001",
      name: "Virat Kohli",
      team: "India",
      teamShortName: "IND",
      role: "Batsman",
      credits: 10.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 115,
        runs: 4008,
        average: 52.73,
        strikeRate: 137.96,
        fifties: 37,
        hundreds: 1
      },
      recentForm: [45, 82, 23, 67, 91]
    },
    {
      id: "p002",
      name: "Rohit Sharma",
      team: "India",
      teamShortName: "IND",
      role: "Batsman",
      credits: 10.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 159,
        runs: 4231,
        average: 32.05,
        strikeRate: 140.89,
        fifties: 32,
        hundreds: 5
      },
      recentForm: [56, 34, 78, 12, 45]
    },
    {
      id: "p003",
      name: "Suryakumar Yadav",
      team: "India",
      teamShortName: "IND",
      role: "Batsman",
      credits: 10.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 65,
        runs: 2340,
        average: 46.80,
        strikeRate: 168.12,
        fifties: 20,
        hundreds: 4
      },
      recentForm: [89, 45, 112, 67, 33]
    },
    {
      id: "p004",
      name: "KL Rahul",
      team: "India",
      teamShortName: "IND",
      role: "Wicket-Keeper",
      credits: 9.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 72,
        runs: 2265,
        average: 37.75,
        strikeRate: 139.12,
        fifties: 22,
        hundreds: 2
      },
      recentForm: [34, 67, 23, 89, 45]
    },
    {
      id: "p005",
      name: "Rishabh Pant",
      team: "India",
      teamShortName: "IND",
      role: "Wicket-Keeper",
      credits: 9.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 66,
        runs: 987,
        average: 23.02,
        strikeRate: 126.34,
        fifties: 4,
        hundreds: 0
      },
      recentForm: [23, 45, 67, 12, 34]
    },
    {
      id: "p006",
      name: "Hardik Pandya",
      team: "India",
      teamShortName: "IND",
      role: "All-Rounder",
      credits: 9.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 87,
        runs: 1271,
        wickets: 63,
        average: 24.44,
        economy: 8.97
      },
      recentForm: [45, 23, 56, 34, 78]
    },
    {
      id: "p007",
      name: "Ravindra Jadeja",
      team: "India",
      teamShortName: "IND",
      role: "All-Rounder",
      credits: 9.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 67,
        runs: 456,
        wickets: 51,
        average: 28.12,
        economy: 7.12
      },
      recentForm: [23, 34, 45, 12, 56]
    },
    {
      id: "p008",
      name: "Jasprit Bumrah",
      team: "India",
      teamShortName: "IND",
      role: "Bowler",
      credits: 9.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 70,
        wickets: 89,
        average: 18.23,
        economy: 6.24,
        bestBowling: "4/14"
      },
      recentForm: [2, 3, 1, 4, 2]
    },
    {
      id: "p009",
      name: "Yuzvendra Chahal",
      team: "India",
      teamShortName: "IND",
      role: "Bowler",
      credits: 8.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 72,
        wickets: 96,
        average: 25.12,
        economy: 8.12,
        bestBowling: "6/25"
      },
      recentForm: [1, 2, 3, 1, 2]
    },
    {
      id: "p010",
      name: "Bhuvneshwar Kumar",
      team: "India",
      teamShortName: "IND",
      role: "Bowler",
      credits: 8.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 87,
        wickets: 90,
        average: 24.67,
        economy: 7.34,
        bestBowling: "5/24"
      },
      recentForm: [2, 1, 2, 3, 1]
    },
    {
      id: "p011",
      name: "Arshdeep Singh",
      team: "India",
      teamShortName: "IND",
      role: "Bowler",
      credits: 8.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 45,
        wickets: 56,
        average: 21.34,
        economy: 8.23,
        bestBowling: "4/32"
      },
      recentForm: [3, 2, 1, 2, 3]
    },

    // Australia Players
    {
      id: "p012",
      name: "David Warner",
      team: "Australia",
      teamShortName: "AUS",
      role: "Batsman",
      credits: 10.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 99,
        runs: 3120,
        average: 33.89,
        strikeRate: 142.45,
        fifties: 28,
        hundreds: 1
      },
      recentForm: [67, 45, 89, 23, 56]
    },
    {
      id: "p013",
      name: "Travis Head",
      team: "Australia",
      teamShortName: "AUS",
      role: "Batsman",
      credits: 9.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 34,
        runs: 890,
        average: 29.67,
        strikeRate: 145.23,
        fifties: 6,
        hundreds: 1
      },
      recentForm: [78, 34, 56, 89, 12]
    },
    {
      id: "p014",
      name: "Steve Smith",
      team: "Australia",
      teamShortName: "AUS",
      role: "Batsman",
      credits: 9.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 67,
        runs: 1123,
        average: 26.12,
        strikeRate: 125.67,
        fifties: 5,
        hundreds: 0
      },
      recentForm: [34, 56, 23, 45, 67]
    },
    {
      id: "p015",
      name: "Glenn Maxwell",
      team: "Australia",
      teamShortName: "AUS",
      role: "All-Rounder",
      credits: 9.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 95,
        runs: 2045,
        wickets: 34,
        average: 25.89,
        economy: 7.89
      },
      recentForm: [89, 45, 67, 123, 34]
    },
    {
      id: "p016",
      name: "Marcus Stoinis",
      team: "Australia",
      teamShortName: "AUS",
      role: "All-Rounder",
      credits: 8.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 45,
        runs: 567,
        wickets: 23,
        average: 21.34,
        economy: 8.45
      },
      recentForm: [34, 23, 56, 45, 12]
    },
    {
      id: "p017",
      name: "Matthew Wade",
      team: "Australia",
      teamShortName: "AUS",
      role: "Wicket-Keeper",
      credits: 8.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 56,
        runs: 987,
        average: 23.45,
        strikeRate: 134.56,
        fifties: 4,
        hundreds: 0
      },
      recentForm: [23, 45, 34, 67, 12]
    },
    {
      id: "p018",
      name: "Pat Cummins",
      team: "Australia",
      teamShortName: "AUS",
      role: "Bowler",
      credits: 9.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 56,
        wickets: 67,
        average: 23.45,
        economy: 7.89,
        bestBowling: "5/34"
      },
      recentForm: [2, 3, 1, 2, 3]
    },
    {
      id: "p019",
      name: "Mitchell Starc",
      team: "Australia",
      teamShortName: "AUS",
      role: "Bowler",
      credits: 9.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 67,
        wickets: 78,
        average: 22.12,
        economy: 7.56,
        bestBowling: "4/27"
      },
      recentForm: [3, 2, 2, 1, 3]
    },
    {
      id: "p020",
      name: "Adam Zampa",
      team: "Australia",
      teamShortName: "AUS",
      role: "Bowler",
      credits: 8.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 78,
        wickets: 89,
        average: 24.56,
        economy: 6.89,
        bestBowling: "5/19"
      },
      recentForm: [2, 3, 1, 2, 2]
    },
    {
      id: "p021",
      name: "Josh Hazlewood",
      team: "Australia",
      teamShortName: "AUS",
      role: "Bowler",
      credits: 8.5,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 34,
        wickets: 45,
        average: 21.78,
        economy: 7.23,
        bestBowling: "4/12"
      },
      recentForm: [1, 2, 3, 2, 1]
    },
    {
      id: "p022",
      name: "Cameron Green",
      team: "Australia",
      teamShortName: "AUS",
      role: "All-Rounder",
      credits: 8.0,
      points: 0,
      image: null,
      isPlaying: true,
      stats: {
        matches: 23,
        runs: 345,
        wickets: 12,
        average: 19.67,
        economy: 8.12
      },
      recentForm: [23, 34, 45, 12, 56]
    }
  ]
};

export const getPlayersByMatchId = (matchId) => {
  return samplePlayers[matchId] || [];
};

export const getPlayerById = (matchId, playerId) => {
  const players = samplePlayers[matchId] || [];
  return players.find(p => p.id === playerId);
};

export const getPlayersByRole = (matchId, role) => {
  const players = samplePlayers[matchId] || [];
  return players.filter(p => p.role === role);
};

export const getPlayersByTeam = (matchId, team) => {
  const players = samplePlayers[matchId] || [];
  return players.filter(p => p.team === team);
};