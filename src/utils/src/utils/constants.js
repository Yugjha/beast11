// src/utils/constants.js

export const APP_NAME = "Beast11";

export const TEAM_RULES = {
  MAX_PLAYERS: 11,
  MAX_CREDITS: 100,
  MAX_PLAYERS_FROM_TEAM: 7,
  MIN_PLAYERS_FROM_TEAM: 4,
  ROLES: {
    'Wicket-Keeper': { min: 1, max: 4, shortName: 'WK' },
    'Batsman': { min: 3, max: 6, shortName: 'BAT' },
    'All-Rounder': { min: 1, max: 4, shortName: 'AR' },
    'Bowler': { min: 3, max: 6, shortName: 'BOWL' }
  }
};

export const SPORTS = [
  { id: 'cricket', name: 'Cricket', icon: '🏏', color: '#22c55e' },
  { id: 'football', name: 'Football', icon: '⚽', color: '#3b82f6' },
  { id: 'basketball', name: 'Basketball', icon: '🏀', color: '#f97316' },
  { id: 'kabaddi', name: 'Kabaddi', icon: '🤼', color: '#8b5cf6' }
];

export const CONTEST_TYPES = {
  mega: { name: 'Mega Contest', color: 'bg-gradient-to-r from-yellow-500 to-orange-500' },
  grand: { name: 'Grand League', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
  h2h: { name: 'Head to Head', color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
  winner: { name: 'Winner Takes All', color: 'bg-gradient-to-r from-red-500 to-pink-500' },
  small: { name: 'Small League', color: 'bg-gradient-to-r from-green-500 to-emerald-500' },
  practice: { name: 'Practice', color: 'bg-gradient-to-r from-gray-500 to-gray-600' }
};

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', icon: '🏠', href: '/' },
  { id: 'my-matches', label: 'My Matches', icon: '🏆', href: '/my-contests' },
  { id: 'winners', label: 'Winners', icon: '🎖️', href: '/winners' },
  { id: 'profile', label: 'Profile', icon: '👤', href: '/profile' }
];

export const POINTS_SYSTEM = {
  cricket: {
    batting: {
      run: 1,
      boundary: 1,
      six: 2,
      halfCentury: 8,
      century: 16,
      duck: -2
    },
    bowling: {
      wicket: 25,
      maidenOver: 8,
      threeWickets: 4,
      fourWickets: 8,
      fiveWickets: 16
    },
    fielding: {
      catch: 8,
      stumping: 12,
      runOut: 6
    }
  }
};

export const ERROR_MESSAGES = {
  TEAM_FULL: "Your team is already full (11 players)",
  NOT_ENOUGH_CREDITS: "You don't have enough credits",
  MAX_PLAYERS_TEAM: "Maximum 7 players allowed from one team",
  MIN_PLAYERS_TEAM: "Minimum 4 players required from each team",
  INVALID_COMPOSITION: "Invalid team composition",
  SELECT_CAPTAIN: "Please select a captain",
  SELECT_VICE_CAPTAIN: "Please select a vice-captain",
  SAME_CAPTAIN_VC: "Captain and Vice-Captain cannot be the same player"
};

export const SUCCESS_MESSAGES = {
  TEAM_CREATED: "Team created successfully!",
  CONTEST_JOINED: "Contest joined successfully!",
  TEAM_SAVED: "Team saved successfully!"
};