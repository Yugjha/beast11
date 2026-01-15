// src/app/api/matches/route.js
import { NextResponse } from 'next/server';
import { sampleMatches } from '@/data/matches';

// GET /api/matches - Get all matches
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const sport = searchParams.get('sport');
    const status = searchParams.get('status');

    let matches = [...sampleMatches];

    // Filter by sport
    if (sport && sport !== 'all') {
      matches = matches.filter(m => m.sport.toLowerCase() === sport.toLowerCase());
    }

    // Filter by status
    if (status) {
      matches = matches.filter(m => m.status === status);
    }

    return NextResponse.json({
      success: true,
      count: matches.length,
      data: matches
    });
  } catch (error) {
    console.error('Error fetching matches:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch matches' },
      { status: 500 }
    );
  }
}