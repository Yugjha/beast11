// src/app/api/matches/[matchId]/route.js
import { NextResponse } from 'next/server';
import { getMatchById } from '@/data/matches';
import { getPlayersByMatchId } from '@/data/players';
import { getContestsByMatchId } from '@/data/contests';

// GET /api/matches/[matchId] - Get match details
export async function GET(request, { params }) {
  try {
    const { matchId } = params;

    const match = getMatchById(matchId);

    if (!match) {
      return NextResponse.json(
        { success: false, error: 'Match not found' },
        { status: 404 }
      );
    }

    const players = getPlayersByMatchId(matchId);
    const contests = getContestsByMatchId(matchId);

    return NextResponse.json({
      success: true,
      data: {
        match,
        players,
        contests
      }
    });
  } catch (error) {
    console.error('Error fetching match:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch match details' },
      { status: 500 }
    );
  }
}