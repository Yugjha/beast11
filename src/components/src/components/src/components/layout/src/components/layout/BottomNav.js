// src/components/layout/BottomNav.js
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home', icon: HomeIcon },
    { href: '/my-contests', label: 'My Matches', icon: TrophyIcon },
    { href: '/winners', label: 'Winners', icon: MedalIcon },
    { href: '/profile', label: 'Profile', icon: UserIcon }
  ];

  // Don't show on certain pages
  const hiddenPaths = ['/login', '/register', '/create-team'];
  if (hiddenPaths.some(path => pathname.startsWith(path))) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-md border-t border-gray-800 z-50">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex flex-col items-center justify-center w-full h-full gap-1 transition-all
                ${isActive 
                  ? 'text-purple-400' 
                  : 'text-gray-500 hover:text-gray-300'
                }
              `}
            >
              <div className={`
                p-1.5 rounded-xl transition-all
                ${isActive ? 'bg-purple-500/20' : ''}
              `}>
                <Icon className="w-5 h-5" filled={isActive} />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'text-purple-400' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
      
      {/* Safe area for phones with gesture navigation */}
      <div className="h-safe-area-inset-bottom bg-gray-900" />
    </nav>
  );
}

// Icon Components
function HomeIcon({ className, filled }) {
  return filled ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 12h3v9h6v-6h2v6h6v-9h3L12 2z"/>
    </svg>
  ) : (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

function TrophyIcon({ className, filled }) {
  return filled ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C13.1 2 14 2.9 14 4V5H19V8C19 9.66 17.66 11 16 11H15.91C15.44 13.22 13.9 15 12 15.87V18H15V20H9V18H12V15.87C10.1 15 8.56 13.22 8.09 11H8C6.34 11 5 9.66 5 8V5H10V4C10 2.9 10.9 2 12 2M7 7V8C7 8.55 7.45 9 8 9H8.07C8.03 8.67 8 8.34 8 8V7H7M16 7H16V8C16 8.34 15.97 8.67 15.93 9H16C16.55 9 17 8.55 17 8V7Z"/>
    </svg>
  ) : (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

function MedalIcon({ className, filled }) {
  return filled ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L14.2 6.4L19 7.2L15.5 10.6L16.4 15.4L12 13.1L7.6 15.4L8.5 10.6L5 7.2L9.8 6.4L12 2Z"/>
      <path d="M8 15L6 22L12 19L18 22L16 15" opacity="0.5"/>
    </svg>
  ) : (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  );
}

function UserIcon({ className, filled }) {
  return filled ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
  ) : (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}