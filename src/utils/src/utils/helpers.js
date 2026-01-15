// src/utils/helpers.js

// Format currency in Indian format
export const formatCurrency = (amount) => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return `₹${amount}`;
};

// Format number with commas
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Calculate time remaining
export const getTimeRemaining = (targetDate) => {
  const now = new Date().getTime();
  const target = new Date(targetDate).getTime();
  const difference = target - now;

  if (difference <= 0) {
    return { expired: true, text: "Started" };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  if (days > 0) {
    return { expired: false, text: `${days}d ${hours}h` };
  } else if (hours > 0) {
    return { expired: false, text: `${hours}h ${minutes}m` };
  } else if (minutes > 0) {
    return { expired: false, text: `${minutes}m ${seconds}s` };
  } else {
    return { expired: false, text: `${seconds}s` };
  }
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return date.toLocaleDateString('en-IN', options);
};

// Calculate spots filled percentage
export const getSpotsPercentage = (filled, total) => {
  return Math.round((filled / total) * 100);
};

// Get role short name
export const getRoleShortName = (role) => {
  const roleMap = {
    'Wicket-Keeper': 'WK',
    'Batsman': 'BAT',
    'All-Rounder': 'AR',
    'Bowler': 'BOWL'
  };
  return roleMap[role] || role;
};

// Get role color
export const getRoleColor = (role) => {
  const colorMap = {
    'Wicket-Keeper': 'text-yellow-400',
    'Batsman': 'text-blue-400',
    'All-Rounder': 'text-green-400',
    'Bowler': 'text-purple-400'
  };
  return colorMap[role] || 'text-gray-400';
};

// Get role background color
export const getRoleBgColor = (role) => {
  const colorMap = {
    'Wicket-Keeper': 'bg-yellow-500/20',
    'Batsman': 'bg-blue-500/20',
    'All-Rounder': 'bg-green-500/20',
    'Bowler': 'bg-purple-500/20'
  };
  return colorMap[role] || 'bg-gray-500/20';
};

// Validate team composition
export const validateTeamComposition = (players) => {
  const composition = {
    'Wicket-Keeper': 0,
    'Batsman': 0,
    'All-Rounder': 0,
    'Bowler': 0
  };

  players.forEach(player => {
    composition[player.role]++;
  });

  const rules = {
    'Wicket-Keeper': { min: 1, max: 4 },
    'Batsman': { min: 3, max: 6 },
    'All-Rounder': { min: 1, max: 4 },
    'Bowler': { min: 3, max: 6 }
  };

  const errors = [];

  for (const [role, count] of Object.entries(composition)) {
    if (count < rules[role].min) {
      errors.push(`Select at least ${rules[role].min} ${role}(s)`);
    }
    if (count > rules[role].max) {
      errors.push(`Maximum ${rules[role].max} ${role}(s) allowed`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    composition
  };
};

// Calculate total credits
export const calculateTotalCredits = (players) => {
  return players.reduce((sum, player) => sum + player.credits, 0);
};

// Check if can add player
export const canAddPlayer = (selectedPlayers, newPlayer, maxCredits = 100) => {
  if (selectedPlayers.length >= 11) {
    return { canAdd: false, reason: "Team is full (11 players)" };
  }

  const currentCredits = calculateTotalCredits(selectedPlayers);
  if (currentCredits + newPlayer.credits > maxCredits) {
    return { canAdd: false, reason: "Not enough credits" };
  }

  // Check max players from same team (max 7)
  const sameTeamCount = selectedPlayers.filter(p => p.team === newPlayer.team).length;
  if (sameTeamCount >= 7) {
    return { canAdd: false, reason: `Maximum 7 players from ${newPlayer.team}` };
  }

  return { canAdd: true, reason: null };
};

// Generate team name
export const generateTeamName = (userId, teamNumber) => {
  return `Team ${teamNumber}`;
};

// Calculate points multiplier for captain/vice-captain
export const calculatePoints = (basePoints, isCaptain, isViceCaptain) => {
  if (isCaptain) return basePoints * 2;
  if (isViceCaptain) return basePoints * 1.5;
  return basePoints;
};