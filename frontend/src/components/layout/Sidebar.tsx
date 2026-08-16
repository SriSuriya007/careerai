import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { user, signOut } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: 'dashboard' },
    { name: 'Resume Builder', path: '/resume', icon: 'description' },
    { name: 'Interview Prep', path: '/interview', icon: 'forum' },
    { name: 'Job Search', path: '/job-search', icon: 'work' },
    { name: 'Settings', path: '/settings', icon: 'settings' },
  ];

  return (
    <aside className="w-[260px] bg-[#0c0c0c]/90 backdrop-blur-2xl border-r border-white/10 h-screen sticky top-0 flex flex-col justify-between z-20 shrink-0 shadow-2xl">
      <div>
        {/* Brand Header */}
        <div className="h-20 flex items-center px-6 border-b border-white/10">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-[#FFFDFB]">CareerAI</h1>
            <p className="text-[10px] text-[#EC7C22] font-bold tracking-widest uppercase flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EC7C22] animate-pulse"></span>
              GENAI PLATFORM
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#EC7C22]/20 to-[#181818] text-[#FFFDFB] border-l-4 border-[#EC7C22] shadow-md shadow-amber-950/20 font-bold'
                    : 'text-neutral-400 hover:bg-white/5 hover:text-[#EC7C22]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`material-symbols-outlined text-xl ${isActive ? 'icon-fill text-[#EC7C22]' : ''}`}>
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Pro Badge & User Footer */}
      <div className="p-4 border-t border-white/10 bg-[#080808]/80">
        <div className="mb-4 p-3.5 bg-gradient-to-br from-[#1a1410] to-[#0f0c09] border border-[#EC7C22]/30 text-white rounded-xl shadow-lg text-xs">
          <div className="flex items-center justify-between font-bold mb-1">
            <span className="flex items-center gap-1.5 text-[#EC7C22]">
              <span className="material-symbols-outlined text-base icon-fill">stars</span>
              Pro Tier Active
            </span>
          </div>
          <p className="text-[11px] text-neutral-400">Gemini 2.5 AI & Adzuna Live Integration</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#EC7C22] to-[#A4510E] text-white font-bold flex items-center justify-center text-sm shrink-0 shadow-md shadow-amber-900/30">
              {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-[#FFFDFB] truncate">
                {user?.fullName || 'Alex Morgan'}
              </p>
              <p className="text-[11px] text-neutral-400 truncate">{user?.email || 'alex@example.com'}</p>
            </div>
          </div>
          <button
            onClick={() => signOut()}
            title="Sign Out"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-amber-500 hover:bg-white/5 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
