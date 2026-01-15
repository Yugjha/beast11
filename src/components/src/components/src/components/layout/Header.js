// src/components/layout/Header.js
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Mock user data (will come from auth later)
  const user = {
    name: "John Doe",
    balance: 5000,
    isLoggedIn: true
  };

  return (
    <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-xl">🏏</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Beast11
              </h1>
              <p className="text-[10px] text-gray-500 -mt-1">Fantasy Sports</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="/" active={pathname === '/'}>Home</NavLink>
            <NavLink href="/my-contests" active={pathname === '/my-contests'}>My Contests</NavLink>
            <NavLink href="/winners" active={pathname === '/winners'}>Winners</NavLink>
            <NavLink href="/how-to-play" active={pathname === '/how-to-play'}>How to Play</NavLink>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {user.isLoggedIn ? (
              <>
                {/* Wallet */}
                <Link 
                  href="/wallet"
                  className="hidden sm:flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors"
                >
                  <span className="text-green-400">💰</span>
                  <span className="font-semibold">₹{user.balance.toLocaleString()}</span>
                  <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">ADD</span>
                </Link>

                {/* Notifications */}
                <button className="relative p-2 hover:bg-gray-800 rounded-lg transition-colors">
                  <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Profile */}
                <Link 
                  href="/profile"
                  className="flex items-center gap-2 hover:bg-gray-800 p-2 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold">{user.name.charAt(0)}</span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium">{user.name.split(' ')[0]}</span>
                </Link>
              </>
            ) : (
              <>
                <Link 
                  href="/login"
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link 
                  href="/register"
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800 animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-2">
              <MobileNavLink href="/" onClick={() => setIsMenuOpen(false)}>
                🏠 Home
              </MobileNavLink>
              <MobileNavLink href="/my-contests" onClick={() => setIsMenuOpen(false)}>
                🏆 My Contests
              </MobileNavLink>
              <MobileNavLink href="/winners" onClick={() => setIsMenuOpen(false)}>
                🎖️ Winners
              </MobileNavLink>
              <MobileNavLink href="/how-to-play" onClick={() => setIsMenuOpen(false)}>
                📖 How to Play
              </MobileNavLink>
              <MobileNavLink href="/wallet" onClick={() => setIsMenuOpen(false)}>
                💰 Wallet (₹{user.balance.toLocaleString()})
              </MobileNavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// Desktop Nav Link Component
function NavLink({ href, active, children }) {
  return (
    <Link 
      href={href}
      className={`
        px-3 py-2 rounded-lg font-medium transition-all
        ${active 
          ? 'text-purple-400 bg-purple-500/10' 
          : 'text-gray-400 hover:text-white hover:bg-gray-800'
        }
      `}
    >
      {children}
    </Link>
  );
}

// Mobile Nav Link Component
function MobileNavLink({ href, onClick, children }) {
  return (
    <Link 
      href={href}
      onClick={onClick}
      className="px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
    >
      {children}
    </Link>
  );
}