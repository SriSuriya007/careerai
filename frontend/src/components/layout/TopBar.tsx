import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface TopBarProps {
  title: string;
  subtitle?: string;
}

interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  icon: string;
  unread: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({ title, subtitle }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      title: 'Resume Auto-Optimized',
      desc: 'Gemini 2.5 AI boosted STAR bullet points for Senior AI Engineer (Score: 96%).',
      time: '10 min ago',
      icon: 'auto_awesome',
      unread: true
    },
    {
      id: '2',
      title: '12 New Job Matches',
      desc: 'Matching positions found in Tamil Nadu, Erode & Remote India.',
      time: '2 hours ago',
      icon: 'work',
      unread: true
    },
    {
      id: '3',
      title: 'Mock Interview Evaluated',
      desc: 'STAR Coach evaluated your response on System Architecture (88/100).',
      time: 'Yesterday',
      icon: 'psychology',
      unread: true
    }
  ]);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Global ⌘K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const navResources = [
    { name: 'Resume Builder & ATS Optimizer', path: '/resume', category: 'Tool', icon: 'description', desc: 'Auto-optimize STAR bullets & live preview' },
    { name: 'AI Interview Prep Coach', path: '/interview', category: 'Tool', icon: 'forum', desc: 'Mock interview session & STAR feedback' },
    { name: 'Job Search (Tamil Nadu & India)', path: '/job-search', category: 'Jobs', icon: 'work', desc: 'Find live Adzuna jobs by location & role' },
    { name: 'Executive Dashboard Overview', path: '/', category: 'Overview', icon: 'dashboard', desc: 'ATS score, recent activity & bento stats' },
    { name: 'Profile & Settings', path: '/settings', category: 'Account', icon: 'settings', desc: 'Salary sliders, AI model tier & Supabase DB' }
  ];

  const filteredResources = navResources.filter(
    (r) =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="h-20 border-b border-white/10 bg-[#0c0c0c]/90 backdrop-blur-2xl px-8 flex items-center justify-between sticky top-0 z-30 shadow-xl">
      <div>
        <h2 className="text-2xl font-extrabold text-[#FFFDFB] tracking-tight">{title}</h2>
        {subtitle && <p className="text-xs text-neutral-400 font-medium">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar Input Trigger */}
        <div className="relative hidden md:block w-72">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 text-lg">
            search
          </span>
          <input
            type="text"
            placeholder="Search platform resources..."
            value={searchQuery}
            onFocus={() => setIsSearchOpen(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            className="w-full bg-[#181818] border border-white/10 rounded-full pl-10 pr-10 py-2 text-xs text-[#FFFDFB] placeholder:text-neutral-500 focus:outline-none focus:border-[#EC7C22] transition-all shadow-inner"
          />
          <kbd
            onClick={() => setIsSearchOpen(true)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-neutral-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded cursor-pointer hover:text-[#EC7C22]"
          >
            ⌘K
          </kbd>
        </div>

        {/* Notifications Icon Button & Popover */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen((prev) => !prev)}
            title="Notifications"
            className="p-2.5 rounded-full text-neutral-400 hover:text-[#FFFDFB] hover:bg-white/5 transition-colors relative"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#EC7C22] ring-2 ring-[#080808] animate-pulse"></span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#121212] border border-white/10 rounded-2xl shadow-2xl p-4 z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-[#FFFDFB]">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="bg-[#EC7C22]/15 text-[#EC7C22] border border-[#EC7C22]/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {unreadCount} New
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-[11px] font-bold text-[#EC7C22] hover:underline"
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-2 max-h-80 overflow-y-auto pr-1">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-xl border text-xs transition-colors flex items-start gap-3 ${
                      n.unread
                        ? 'bg-[#181818] border-[#EC7C22]/30 text-[#FFFDFB]'
                        : 'bg-white/5 border-white/10 text-neutral-400'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#EC7C22]/15 border border-[#EC7C22]/30 text-[#EC7C22] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="material-symbols-outlined text-base icon-fill">{n.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <span className="font-bold text-[#FFFDFB]">{n.title}</span>
                        <span className="text-[10px] text-neutral-500">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-snug">{n.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-white/10"></div>

        <div className="flex items-center gap-2 bg-[#EC7C22]/10 border border-[#EC7C22]/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#EC7C22]">
          <span className="w-2 h-2 rounded-full bg-[#EC7C22] animate-pulse"></span>
          <span>Gemini 2.5 Active</span>
        </div>
      </div>

      {/* Interactive Command Palette Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex justify-center pt-24 px-4"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-[#121212] border border-white/10 rounded-3xl shadow-2xl p-6 flex flex-col gap-4 animate-fadeIn h-max"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 bg-[#181818] border border-white/10 rounded-2xl px-4 py-3">
              <span className="material-symbols-outlined text-[#EC7C22] text-xl">search</span>
              <input
                ref={searchInputRef}
                type="text"
                autoFocus
                placeholder="Search tools, jobs, resume builder, settings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-[#FFFDFB] font-bold focus:outline-none placeholder:text-neutral-500"
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-xs font-bold text-neutral-400 hover:text-white px-2 py-1 bg-white/5 rounded-lg border border-white/10"
              >
                ESC
              </button>
            </div>

            <div className="flex flex-col gap-2 max-h-96 overflow-y-auto">
              <span className="text-[10px] font-extrabold uppercase text-neutral-500 tracking-wider">
                Matching Platform Resources ({filteredResources.length})
              </span>
              {filteredResources.map((res) => (
                <button
                  key={res.path}
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigate(res.path);
                  }}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 hover:bg-[#EC7C22]/15 hover:border-[#EC7C22]/40 border border-white/10 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 text-[#EC7C22] flex items-center justify-center group-hover:bg-[#EC7C22] group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-lg">{res.icon}</span>
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#FFFDFB] group-hover:text-[#EC7C22] transition-colors">
                        {res.name}
                      </div>
                      <div className="text-[11px] text-neutral-400 font-medium">{res.desc}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-white/5 border border-white/10 text-neutral-400 px-2 py-1 rounded-lg group-hover:text-[#EC7C22]">
                    {res.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
