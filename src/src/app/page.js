// src/app/page.js
'use client';

import { useState } from 'react';
import MatchList from '@/components/matches/MatchList';
import SportsFilter from '@/components/matches/SportsFilter';
import { sampleMatches } from '@/data/matches';

export default function HomePage() {
  const [activeSport, setActiveSport] = useState('all');

  // Filter matches based on selected sport
  const filteredMatches = activeSport === 'all' 
    ? sampleMatches 
    : sampleMatches.filter(match => match.sport.toLowerCase() === activeSport);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Play Fantasy Sports
              </span>
              <br />
              <span className="text-white">Win Real Cash!</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-6 max-w-2xl mx-auto">
              Create your dream team, join contests, and compete with millions of players across India.
            </p>
            
            {/* Stats */}
            <div className="flex justify-center gap-8 md:gap-16">
              <div className="text-center">
                <p className="text-2xl md:text-4xl font-bold text-white">10M+</p>
                <p className="text-xs md:text-sm text-gray-400">Active Users</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-4xl font-bold text-green-400">₹100Cr+</p>
                <p className="text-xs md:text-sm text-gray-400">Winnings Distributed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-4xl font-bold text-yellow-400">50K+</p>
                <p className="text-xs md:text-sm text-gray-400">Daily Winners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        {/* Sports Filter */}
        <div className="mb-6">
          <SportsFilter 
            activeSport={activeSport} 
            onSportChange={setActiveSport} 
          />
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Upcoming Matches</h2>
            <p className="text-sm text-gray-400">Select a match to create your team</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-gray-400">Live updates</span>
          </div>
        </div>

        {/* Match List */}
        <MatchList 
          matches={filteredMatches}
          emptyMessage={`No ${activeSport === 'all' ? '' : activeSport} matches available`}
        />

        {/* How It Works Section */}
        <div className="mt-12 mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-white text-center mb-8">
            How to Play?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, icon: '🏏', title: 'Select Match', desc: 'Choose from upcoming matches' },
              { step: 2, icon: '👥', title: 'Create Team', desc: 'Pick 11 players within budget' },
              { step: 3, icon: '🎯', title: 'Join Contest', desc: 'Enter free or paid contests' },
              { step: 4, icon: '🏆', title: 'Win Prizes', desc: 'Earn points & win cash' }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-purple-500/20">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-xs font-bold text-black">
                    {item.step}
                  </div>
                </div>
                <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Download App Banner */}
        <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-2xl p-6 md:p-8 border border-purple-500/20 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Get ₹100 Bonus on App Download!
              </h3>
              <p className="text-gray-300">
                Download the Beast11 app and get instant bonus to start playing.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-black hover:bg-gray-900 px-6 py-3 rounded-xl transition-all">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400">Download on</p>
                  <p className="font-semibold">App Store</p>
                </div>
              </button>
              <button className="flex items-center gap-2 bg-black hover:bg-gray-900 px-6 py-3 rounded-xl transition-all">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400">Get it on</p>
                  <p className="font-semibold">Google Play</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}