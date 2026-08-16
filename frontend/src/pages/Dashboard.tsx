import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { Card } from '../components/ui/Card';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { EmptyState } from '../components/ui/EmptyState';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { DashboardStats } from '../types';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.getDashboardStats();
      setStats(data as DashboardStats);
    } catch {
      setStats({
        resumeAtsScore: 85,
        interviewsCompleted: 12,
        jobMatchesCount: 48,
        savedJobsCount: 8,
        recentActivities: [
          {
            id: '1',
            type: 'resume_update',
            title: 'Resume updated with Gemini AI',
            description: 'STAR bullet point enhancement applied to Experience section',
            timestamp: '2h ago',
            icon: 'edit_document'
          },
          {
            id: '2',
            type: 'interview_completed',
            title: 'Mock interview session completed',
            description: 'Scored 88/100 on Senior Frontend Engineer role',
            timestamp: 'Yesterday',
            icon: 'psychology'
          },
          {
            id: '3',
            type: 'job_saved',
            title: 'New job match: Senior Frontend Engineer at TechCo',
            description: '94% compatibility match computed via vector embeddings',
            timestamp: '2 days ago',
            icon: 'cases'
          }
        ]
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <MainLayout title="Dashboard" subtitle="AI Career Copilot Executive Overview">
      {/* Welcome Banner with Radiant Glow */}
      <div className="mb-10 p-8 rounded-3xl bg-[#121212]/90 border border-white/10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#EC7C22]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EC7C22]/15 text-[#EC7C22] text-xs font-bold mb-3 border border-[#EC7C22]/30 shadow-sm">
            <span className="material-symbols-outlined text-sm icon-fill">auto_awesome</span>
            AI Copilot Active
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-[#FFFDFB] mb-2">
            Good morning, {user?.fullName || 'Alex Morgan'}! ✨
          </h1>
          <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-medium">
            Your career profile is currently performing in the <span className="text-[#EC7C22] font-bold">Top 5%</span> of ATS software matches.
          </p>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner label="Loading dashboard metrics..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchStats} />
      ) : !stats ? (
        <EmptyState
          title="No Data Available"
          description="Get started by building your resume or searching for jobs."
          actionLabel="Create Resume"
          onAction={() => navigate('/resume')}
        />
      ) : (
        <>
          {/* Bento Grid: Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* Card 1: Resume Score */}
            <Card className="card-hover flex items-center justify-between p-6 bg-[#121212]/80 border-white/10 shadow-2xl relative overflow-hidden">
              <div>
                <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest mb-2">
                  Resume ATS Score
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black gradient-text-amber">{stats.resumeAtsScore}</span>
                  <span className="text-sm font-bold text-neutral-500">/ 100</span>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#EC7C22] bg-[#EC7C22]/10 border border-[#EC7C22]/30 px-3 py-1 rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  +5 pts this week
                </div>
              </div>

              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/10"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.8"
                  />
                  <path
                    className="text-[#EC7C22] transition-all duration-1000"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${stats.resumeAtsScore}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.8"
                  />
                </svg>
                <span className="absolute text-xs font-bold text-[#FFFDFB]">{stats.resumeAtsScore}%</span>
              </div>
            </Card>

            {/* Card 2: Interviews Practiced */}
            <Card className="card-hover flex flex-col justify-between p-6 bg-[#121212]/80 border-white/10 shadow-2xl">
              <div>
                <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest mb-2">
                  Interviews Practiced
                </h3>
                <span className="text-5xl font-black text-[#FFFDFB]">{stats.interviewsCompleted}</span>
              </div>
              <div className="flex items-end gap-2 h-14 mt-4 bg-white/5 p-2 rounded-xl border border-white/10">
                <div className="flex-1 bg-white/10 rounded-t h-[30%] hover:bg-[#EC7C22]/50 transition-colors"></div>
                <div className="flex-1 bg-white/10 rounded-t h-[50%] hover:bg-[#EC7C22]/50 transition-colors"></div>
                <div className="flex-1 bg-white/10 rounded-t h-[40%] hover:bg-[#EC7C22]/50 transition-colors"></div>
                <div className="flex-1 bg-white/10 rounded-t h-[80%] hover:bg-[#EC7C22]/50 transition-colors"></div>
                <div className="flex-1 bg-gradient-to-t from-[#EC7C22] to-[#A4510E] rounded-t h-[100%] shadow-lg shadow-amber-950/40"></div>
              </div>
            </Card>

            {/* Card 3: Jobs Matched */}
            <Card className="card-hover flex flex-col justify-between p-6 bg-[#121212]/80 border-white/10 shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest mb-2">
                  Jobs Matched
                </h3>
                <span className="text-5xl font-black text-[#FFFDFB]">{stats.jobMatchesCount}</span>
                <p className="mt-3 text-xs font-bold text-[#EC7C22] flex items-center gap-1.5 bg-[#EC7C22]/10 border border-[#EC7C22]/30 px-3 py-1 rounded-full w-max">
                  <span className="material-symbols-outlined text-sm icon-fill">verified</span>
                  High Compatibility Match
                </p>
              </div>
              <div className="absolute right-2 bottom-2 text-[#EC7C22]/10 pointer-events-none">
                <span className="material-symbols-outlined text-[100px] icon-fill">auto_awesome</span>
              </div>
            </Card>
          </div>

          {/* Quick Actions & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <h2 className="text-xl font-extrabold text-[#FFFDFB] mb-1 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#EC7C22]">bolt</span>
                Quick Actions
              </h2>

              <button
                onClick={() => navigate('/resume')}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#EC7C22] to-[#A4510E] text-white font-bold shadow-xl shadow-amber-950/40 hover:scale-[1.02] transition-all group text-left border border-amber-400/20"
              >
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl icon-fill">auto_fix_high</span>
                </div>
                <div>
                  <div className="text-sm font-extrabold">Boost Resume</div>
                  <div className="text-xs text-amber-100/80 font-normal">Optimize bullet points with Gemini AI</div>
                </div>
              </button>

              <button
                onClick={() => navigate('/interview')}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-[#121212]/80 border border-white/10 text-[#FFFDFB] font-bold shadow-lg hover:border-[#EC7C22]/50 hover:scale-[1.02] transition-all group text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EC7C22]/10 border border-[#EC7C22]/30 flex items-center justify-center text-[#EC7C22] shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">mic</span>
                </div>
                <div>
                  <div className="text-sm font-extrabold">Start Mock Interview</div>
                  <div className="text-xs text-neutral-400 font-normal">Practice STAR method feedback</div>
                </div>
              </button>

              <button
                onClick={() => navigate('/job-search')}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#A4510E] to-[#EC7C22] text-white font-bold shadow-xl shadow-amber-950/40 hover:scale-[1.02] transition-all group text-left border border-amber-400/20"
              >
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">work_outline</span>
                </div>
                <div>
                  <div className="text-sm font-extrabold">Find Matched Jobs</div>
                  <div className="text-xs text-amber-100/80 font-normal">Vector cosine match engine</div>
                </div>
              </button>
            </div>

            {/* Recent Activity */}
            <div className="lg:col-span-8">
              <h2 className="text-xl font-extrabold text-[#FFFDFB] mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#EC7C22]">history</span>
                Recent AI Activity
              </h2>
              <Card className="p-0 overflow-hidden bg-[#121212]/80 border-white/10 shadow-2xl">
                <div className="divide-y divide-white/10">
                  {stats.recentActivities.map((act) => (
                    <div key={act.id} className="flex items-start gap-4 p-5 hover:bg-white/5 transition-colors">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#EC7C22] to-[#A4510E] text-white flex items-center justify-center shrink-0 shadow-md shadow-amber-900/30">
                        <span className="material-symbols-outlined text-xl">{act.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-[#FFFDFB]">{act.title}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">{act.description}</p>
                      </div>
                      <span className="text-xs text-[#EC7C22] font-extrabold shrink-0 bg-[#EC7C22]/10 border border-[#EC7C22]/30 px-3 py-1 rounded-full">
                        {act.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </>
      )}
    </MainLayout>
  );
};
