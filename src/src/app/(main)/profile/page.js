// src/app/(main)/profile/page.js
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Get user from localStorage (in real app, use proper auth)
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      // Demo user data
      setUser({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        balance: 5000,
        totalWinnings: 25000,
        contestsPlayed: 150,
        contestsWon: 45,
        teamsCreated: 200,
        joinedDate: '2024-01-15',
        level: 'Gold',
        xp: 7500
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  const stats = [
    { label: 'Contests Played', value: user.contestsPlayed || 150, icon: '🎮' },
    { label: 'Contests Won', value: user.contestsWon || 45, icon: '🏆' },
    { label: 'Win Rate', value: `${((user.contestsWon || 45) / (user.contestsPlayed || 150) * 100).toFixed(1)}%`, icon: '📊' },
    { label: 'Teams Created', value: user.teamsCreated || 200, icon: '👥' }
  ];

  const menuItems = [
    { icon: '💰', label: 'My Wallet', href: '/wallet', badge: `₹${user.balance?.toLocaleString()}` },
    { icon: '🎁', label: 'Refer & Earn', href: '/refer', badge: 'Earn ₹100' },
    { icon: '📜', label: 'Transaction History', href: '/transactions' },
    { icon: '🏆', label: 'My Winnings', href: '/winnings' },
    { icon: '⚙️', label: 'Settings', href: '/settings' },
    { icon: '🔔', label: 'Notifications', href: '/notifications' },
    { icon: '❓', label: 'Help & Support', href: '/support' },
    { icon: '📋', label: 'Terms & Conditions', href: '/terms' },
    { icon: '🔒', label: 'Privacy Policy', href: '/privacy' }
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Profile Header */}
      <div className="bg-gradient-to-b from-purple-900/50 to-gray-950 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-4xl font-bold shadow-xl">
                {user.name?.charAt(0) || 'U'}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-yellow-500 rounded-full px-2 py-1 text-xs font-bold text-black">
                {user.level || 'Gold'}
              </div>
            </div>

            {/* User Info */}
            <div className="text-center md:text-left flex-1">
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-gray-400">{user.email}</p>
              <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
                <Badge variant="primary">Level {user.level || 'Gold'}</Badge>
                <span className="text-sm text-gray-500">
                  Member since {new Date(user.joinedDate || '2024-01-15').toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Edit Profile Button */}
            <Button variant="outline" size="sm">
              Edit Profile
            </Button>
          </div>

          {/* XP Progress */}
          <div className="mt-6 bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Level Progress</span>
              <span className="text-sm text-purple-400">{user.xp || 7500} / 10000 XP</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                style={{ width: `${((user.xp || 7500) / 10000) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {10000 - (user.xp || 7500)} XP to reach Platinum level
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-4 text-center">
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Wallet Card */}
        <Card className="p-6 mb-6 bg-gradient-to-r from-green-900/30 to-emerald-900/30 border-green-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Balance</p>
              <p className="text-3xl font-bold text-white">₹{user.balance?.toLocaleString() || '5,000'}</p>
              <p className="text-sm text-green-400 mt-1">
                +₹{user.totalWinnings?.toLocaleString() || '25,000'} total winnings
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="success" size="md">
                Add Cash
              </Button>
              <Button variant="outline" size="md">
                Withdraw
              </Button>
            </div>
          </div>
        </Card>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <Card 
              key={index} 
              hover
              className="p-4"
              onClick={() => router.push(item.href)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-white">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <Badge variant={item.badge.includes('₹') ? 'success' : 'primary'} size="sm">
                      {item.badge}
                    </Badge>
                  )}
                  <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Logout Button */}
        <div className="mt-8">
          <Button 
            variant="danger" 
            fullWidth 
            size="lg"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>

        {/* App Version */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Beast11 v1.0.0
        </p>
      </div>
    </div>
  );
}