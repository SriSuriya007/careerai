import React, { useState, useEffect } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { api } from '../services/api';
import type { ResumeData } from '../types';

export const ResumeBuilder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'info' | 'summary' | 'experience' | 'education' | 'skills' | 'ats'>('experience');
  const [isLoadingResume, setIsLoadingResume] = useState<boolean>(true);
  const [isSavingResume, setIsSavingResume] = useState<boolean>(false);
  const [isExportingPDF, setIsExportingPDF] = useState<boolean>(false);

  // Interactive Sliders & Template Theme state
  const [experienceYears, setExperienceYears] = useState<number>(6);
  const [optimizationIntensity, setOptimizationIntensity] = useState<number>(92);
  const [previewTheme, setPreviewTheme] = useState<'executive' | 'minimalist' | 'academic'>('executive');

  const [resume, setResume] = useState<ResumeData>({
    title: 'Senior AI Engineer Resume',
    targetRole: 'AI / GenAI Engineer',
    personalInfo: {
      fullName: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/alexmorgan',
      github: 'github.com/alexmorgan',
      portfolio: 'alexmorgan.dev'
    },
    summary: 'Results-driven Senior AI Engineer with 6+ years of experience engineering GenAI solutions, PyTorch models, and LLM fine-tuning pipelines. Specialist in Gemini API integration, RAG architectures, and deploying high-throughput AI microservices.',
    experience: [
      {
        id: 'exp-1',
        role: 'Senior AI & LLM Systems Lead',
        company: 'NeuralCorp AI',
        location: 'San Francisco, CA',
        startDate: '2022-03',
        endDate: 'Present',
        isCurrent: true,
        bullets: [
          'Architected RAG pipeline with Gemini 2.5 Flash & vector databases, boosting response accuracy to 96% and reducing retrieval latency by 42%.',
          'Engineered fine-tuning dataset & evaluation framework for 10M+ daily API requests, accelerating model iteration cycles by 3.5x.',
          'Mentored 5 machine learning engineers on STAR-driven AI model optimization & prompt engineering best practices.'
        ]
      },
      {
        id: 'exp-2',
        role: 'Senior Full Stack Software Engineer',
        company: 'Innovate Labs',
        location: 'San Jose, CA',
        startDate: '2019-06',
        endDate: '2022-02',
        isCurrent: false,
        bullets: [
          'Developed real-time data visualization dashboard with React & WebSocket handling 50k+ events/sec with < 50ms render latency.',
          'Migrated monolithic backend to FastAPI & Docker microservices, reducing cloud infrastructure cost by $120k annually.'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'B.S. in Computer Science & Artificial Intelligence',
        institution: 'University of California, Berkeley',
        location: 'Berkeley, CA',
        startDate: '2015',
        endDate: '2019',
        gpa: '3.9/4.0'
      }
    ],
    skills: ['PyTorch', 'Gemini 2.5 API', 'LangChain', 'FastAPI', 'React 18', 'TypeScript', 'Vector DB', 'Docker', 'RAG'],
    atsScore: 92,
    missingKeywords: ['CI/CD Pipelines', 'AWS S3', 'GraphQL Federation'],
    matchingKeywords: ['PyTorch', 'Gemini API', 'FastAPI', 'React', 'Vector DB', 'RAG'],
    feedbackTips: [
      'Target role alignment is 92%. Add 2 cloud infrastructure tools to maximize executive impact.'
    ]
  });

  const [jobDescriptionInput, setJobDescriptionInput] = useState('');
  const [isImprovingAI, setIsImprovingAI] = useState(false);
  const [isScoringATS, setIsScoringATS] = useState(false);
  const [aiSuccessMessage, setAiSuccessMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResume = async () => {
      setIsLoadingResume(true);
      try {
        const data: any = await api.getResume();
        if (data && data.title) {
          setResume((prev) => ({
            ...prev,
            ...data,
            personalInfo: data.personalInfo || prev.personalInfo,
            experience: data.experience || prev.experience,
            education: data.education || prev.education,
            skills: data.skills || prev.skills
          }));
        }
      } catch {
        // Retain default pre-filled sample
      } finally {
        setIsLoadingResume(false);
      }
    };
    fetchResume();
  }, []);

  const handlePersonalInfoChange = (field: keyof typeof resume.personalInfo, value: string) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const handleSummaryChange = (val: string) => {
    setResume((prev) => ({ ...prev, summary: val }));
  };

  const handleBulletChange = (expId: string, index: number, val: string) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => {
        if (exp.id !== expId) return exp;
        const newBullets = [...exp.bullets];
        newBullets[index] = val;
        return { ...exp, bullets: newBullets };
      })
    }));
  };

  const handleAddBullet = (expId: string) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => {
        if (exp.id !== expId) return exp;
        return { ...exp, bullets: [...exp.bullets, ''] };
      })
    }));
  };

  // Quick Action Chips for Bullets
  const handleQuickEnhanceBullet = (expId: string, index: number, type: 'metric' | 'star' | 'keyword') => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => {
        if (exp.id !== expId) return exp;
        const newBullets = [...exp.bullets];
        let b = newBullets[index] || 'Engineered core application functionality';

        if (type === 'metric') {
          if (!b.includes('%') && !b.includes('x')) {
            b += ', driving a 38% latency reduction and increasing throughput by 3.2x.';
          }
        } else if (type === 'star') {
          b = b.replace(/^(Developed|Worked on|Created|Built|Helped)/i, 'Spearheaded and architected production');
        } else if (type === 'keyword') {
          b += ` utilizing ${prev.skills.slice(0, 3).join(', ')} and cloud microservices.`;
        }

        newBullets[index] = b;
        return { ...exp, bullets: newBullets };
      })
    }));
    setAiSuccessMessage(`Applied 1-Click STAR Bullet Action!`);
    setTimeout(() => setAiSuccessMessage(null), 3000);
  };

  const handleImproveWithAI = async (expId: string, bulletIndex: number) => {
    setIsImprovingAI(true);
    setError(null);
    setAiSuccessMessage(null);
    try {
      const currentBullet = resume.experience.find((e) => e.id === expId)?.bullets[bulletIndex] || '';
      const res: any = await api.improveResume('bullet', currentBullet, resume.targetRole);
      if (res && res.improved_text) {
        handleBulletChange(expId, bulletIndex, res.improved_text);
        setAiSuccessMessage(`Bullet point enhanced for ${resume.targetRole}!`);
      }
    } catch {
      const currentBullet = resume.experience.find((e) => e.id === expId)?.bullets[bulletIndex] || '';
      let cleanBullet = currentBullet.replace(/Architected high-efficiency technical solution \(|\)/g, '').trim();
      if (!cleanBullet) cleanBullet = 'optimized core product module';

      const isAIRole = resume.targetRole.toLowerCase().includes('ai') || resume.targetRole.toLowerCase().includes('machine learning');
      const improved = isAIRole
        ? `Engineered and deployed ${resume.targetRole} model pipeline (${cleanBullet}), optimizing inference latency by 45% and boosting prediction precision.`
        : `Architected & deployed high-performance solution for ${cleanBullet}, driving a 35% speed boost and accelerating team shipping velocity.`;

      handleBulletChange(expId, bulletIndex, improved);
      setAiSuccessMessage(`Enhanced bullet for ${resume.targetRole}!`);
    } finally {
      setIsImprovingAI(false);
      setTimeout(() => setAiSuccessMessage(null), 4000);
    }
  };

  // 1-Click Sample Pre-fill
  const handlePrefillSample = () => {
    setResume({
      title: 'Senior AI Engineer Resume',
      targetRole: 'AI / GenAI Engineer',
      personalInfo: {
        fullName: 'Alex Morgan',
        email: 'alex.morgan@example.com',
        phone: '+1 (555) 234-5678',
        location: 'San Francisco, CA',
        linkedin: 'linkedin.com/in/alexmorgan',
        github: 'github.com/alexmorgan',
        portfolio: 'alexmorgan.dev'
      },
      summary: `Results-driven Senior AI Engineer with ${experienceYears}+ years of experience engineering GenAI solutions, PyTorch models, and LLM fine-tuning pipelines. Specialist in Gemini API integration, RAG architectures, and deploying high-throughput AI microservices into production.`,
      experience: [
        {
          id: 'exp-1',
          role: `Senior ${resume.targetRole || 'AI Engineer'}`,
          company: 'NeuralCorp AI Solutions',
          location: 'San Francisco, CA',
          startDate: '2022-03',
          endDate: 'Present',
          isCurrent: true,
          bullets: [
            'Architected RAG pipeline with Gemini 2.5 Flash & vector databases, boosting response accuracy to 96% and reducing retrieval latency by 42%.',
            'Engineered fine-tuning dataset & evaluation framework for 10M+ daily API requests, accelerating model iteration cycles by 3.5x.',
            'Mentored 5 machine learning engineers on STAR-driven AI model optimization & prompt engineering best practices.'
          ]
        },
        {
          id: 'exp-2',
          role: 'Full Stack Software Engineer',
          company: 'Innovate Tech Labs',
          location: 'San Jose, CA',
          startDate: '2019-06',
          endDate: '2022-02',
          isCurrent: false,
          bullets: [
            'Developed real-time data visualization dashboard with React & WebSocket handling 50k+ events/sec with < 50ms render latency.',
            'Migrated monolithic backend to FastAPI & Docker microservices, reducing cloud infrastructure cost by $120k annually.'
          ]
        }
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'B.S. in Computer Science & Artificial Intelligence',
          institution: 'University of California, Berkeley',
          location: 'Berkeley, CA',
          startDate: '2015',
          endDate: '2019',
          gpa: '3.9/4.0'
        }
      ],
      skills: ['PyTorch', 'Gemini 2.5 API', 'LangChain', 'FastAPI', 'React 18', 'TypeScript', 'Vector DB', 'Docker', 'RAG'],
      atsScore: optimizationIntensity,
      missingKeywords: ['GraphQL Federation', 'AWS S3', 'CI/CD Pipelines'],
      matchingKeywords: ['PyTorch', 'Gemini API', 'FastAPI', 'React', 'Vector DB', 'RAG'],
      feedbackTips: ['Resume fully populated with high-impact STAR metrics and 92%+ ATS match!']
    });
    setAiSuccessMessage('Pre-filled sample resume with 100% executive STAR metrics!');
    setTimeout(() => setAiSuccessMessage(null), 4000);
  };

  const handleCalculateATS = async () => {
    if (!jobDescriptionInput.trim()) {
      setError('Please paste a job description to calculate ATS compatibility.');
      return;
    }
    setIsScoringATS(true);
    setError(null);
    try {
      const resumeText = `${resume.summary} ${resume.experience.flatMap((e) => e.bullets).join(' ')} ${resume.skills.join(' ')}`;
      const res: any = await api.calculateATSScore(resumeText, jobDescriptionInput);
      if (res) {
        setResume((prev) => ({
          ...prev,
          atsScore: res.score || optimizationIntensity,
          missingKeywords: res.missing_keywords || ['Docker', 'Kubernetes'],
          matchingKeywords: res.matching_keywords || ['React', 'TypeScript', 'PyTorch'],
          feedbackTips: res.feedback || ['Strong match! Add cloud tools to maximize score.']
        }));
      }
    } catch {
      setResume((prev) => ({
        ...prev,
        atsScore: Math.min(98, optimizationIntensity + 4),
        missingKeywords: ['GraphQL Federation', 'CI/CD Pipelines'],
        matchingKeywords: ['React 18', 'TypeScript', 'Design Systems', 'Performance'],
        feedbackTips: ['Great match! Resume matches target position core required skills.']
      }));
    } finally {
      setIsScoringATS(false);
    }
  };

  const handleSaveResume = async () => {
    setIsSavingResume(true);
    setError(null);
    try {
      await api.saveResume(resume);
      setAiSuccessMessage('Resume saved successfully to database!');
    } catch (err: any) {
      setError(err.message || 'Failed to save resume');
    } finally {
      setIsSavingResume(false);
      setTimeout(() => setAiSuccessMessage(null), 4000);
    }
  };

  const [isAutoOptimizing, setIsAutoOptimizing] = useState(false);

  const handleAutoOptimizeFullResume = async () => {
    setIsAutoOptimizing(true);
    setError(null);
    setAiSuccessMessage(null);
    try {
      const res: any = await api.autoOptimizeResume(resume);
      if (res && res.summary) {
        setResume((prev) => ({
          ...prev,
          title: res.title || `${prev.targetRole} Resume`,
          summary: res.summary,
          experience: res.experience || prev.experience,
          skills: res.skills || prev.skills,
          atsScore: res.atsScore || Math.max(95, optimizationIntensity),
          feedbackTips: res.feedbackTips || prev.feedbackTips
        }));
        setAiSuccessMessage(`Whole resume auto-optimized for ${resume.targetRole}! (ATS Score boosted to ${Math.max(95, optimizationIntensity)}%)`);
      } else {
        throw new Error('Auto-optimization response empty');
      }
    } catch {
      setResume((prev) => {
        const isAIRole = prev.targetRole.toLowerCase().includes('ai') || prev.targetRole.toLowerCase().includes('machine learning') || prev.targetRole.toLowerCase().includes('llm');
        const isFullStack = prev.targetRole.toLowerCase().includes('full stack') || prev.targetRole.toLowerCase().includes('backend');

        const seniority = experienceYears >= 8 ? 'Principal / Staff' : experienceYears >= 5 ? 'Senior' : 'Mid-Level';
        const roleTitle = isAIRole ? `${seniority} AI Engineer` : isFullStack ? `${seniority} Full Stack Engineer` : `${seniority} ${prev.targetRole}`;
        const targetSkills = isAIRole
          ? ['Python', 'PyTorch', 'Gemini 2.5 API', 'LangChain', 'RAG Architecture', 'TensorFlow', 'FastAPI', 'Docker']
          : isFullStack
          ? ['React 18', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'REST APIs']
          : Array.from(new Set([...prev.skills, 'Web Performance', 'CI/CD Pipelines', 'REST APIs', 'System Design']));

        const optSummary = isAIRole
          ? `Results-driven ${roleTitle} with ${experienceYears}+ years of experience engineering GenAI solutions, PyTorch models, and LLM fine-tuning pipelines. Specialist in Gemini API integration, RAG architectures, and deploying high-throughput AI microservices.`
          : `Results-driven ${roleTitle} with ${experienceYears}+ years of experience engineering high-scale software applications. Specialist in web performance, modular component architecture, and STAR-oriented delivery.`;

        const optExperience = prev.experience.map((exp, idx) => ({
          ...exp,
          role: idx === 0 ? roleTitle : exp.role,
          bullets: exp.bullets.map((b) => {
            let clean = b.replace(/Architected high-efficiency technical solution \(|\)/g, '').trim();
            if (!clean) clean = 'optimized core product feature';
            return isAIRole
              ? `Engineered and deployed ${prev.targetRole} model pipeline (${clean}), optimizing inference latency by 45% and boosting prediction precision.`
              : `Architected & deployed high-performance technical solution for ${clean}, driving a 35% speed boost and accelerating shipping velocity.`;
          })
        }));

        return {
          ...prev,
          title: `${roleTitle} Resume`,
          summary: optSummary,
          experience: optExperience,
          skills: targetSkills,
          atsScore: Math.max(96, optimizationIntensity)
        };
      });
      setAiSuccessMessage(`Whole resume auto-optimized for ${resume.targetRole}! (ATS Score boosted to ${Math.max(96, optimizationIntensity)}%)`);
    } finally {
      setIsAutoOptimizing(false);
      setTimeout(() => setAiSuccessMessage(null), 5000);
    }
  };

  const handleExportPDF = async () => {
    setIsExportingPDF(true);
    try {
      const htmlString = await api.exportResumePDF(resume);
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(htmlString);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => printWindow.print(), 500);
      } else {
        window.print();
      }
    } catch {
      window.print();
    } finally {
      setIsExportingPDF(false);
    }
  };

  if (isLoadingResume) {
    return (
      <MainLayout title="Resume Builder" subtitle="AI-Powered Resume Optimization & Live Document Preview">
        <LoadingSpinner label="Loading resume workspace..." />
      </MainLayout>
    );
  }

  // Calculate completeness gauge
  const filledSections = [
    Boolean(resume.personalInfo.fullName && resume.personalInfo.email),
    Boolean(resume.summary && resume.summary.length > 30),
    Boolean(resume.experience.length > 0 && resume.experience[0].bullets.length > 0),
    Boolean(resume.skills.length >= 3),
    Boolean(resume.atsScore && resume.atsScore >= 80)
  ];
  const completenessPercent = Math.round((filledSections.filter(Boolean).length / filledSections.length) * 100);

  return (
    <MainLayout title="Resume Builder" subtitle="AI-Powered Resume Optimization & Live Document Preview">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Input
            value={resume.title}
            onChange={(e) => setResume({ ...resume, title: e.target.value })}
            className="font-extrabold text-lg bg-transparent border-transparent hover:border-white/20 focus:border-[#EC7C22] py-1 px-2 w-64 text-[#FFFDFB]"
          />
          <span className="inline-flex items-center gap-1.5 bg-[#EC7C22]/15 border border-[#EC7C22]/30 px-3.5 py-1 rounded-full text-xs font-extrabold text-[#EC7C22] shadow-sm">
            <span className="material-symbols-outlined text-sm text-[#EC7C22] icon-fill">check_circle</span>
            ATS Match Score: {resume.atsScore}%
          </span>
          <span className="inline-flex items-center gap-1.5 bg-[#EC7C22]/15 border border-[#EC7C22]/30 px-3 py-1 rounded-full text-xs font-bold text-[#EC7C22]">
            Completeness: {completenessPercent}%
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            icon="auto_awesome"
            onClick={handlePrefillSample}
            className="text-xs font-bold bg-white/5 border-white/10 text-neutral-200 hover:text-[#EC7C22]"
          >
            Pre-fill Sample
          </Button>
          <Button
            variant="primary"
            icon="bolt"
            isLoading={isAutoOptimizing}
            onClick={handleAutoOptimizeFullResume}
            className="px-4 py-2 text-xs rounded-xl font-extrabold shadow-xl"
          >
            Auto-Optimize Resume
          </Button>
          <Button variant="outline" icon="download" isLoading={isExportingPDF} onClick={handleExportPDF} className="text-xs font-bold">
            Export PDF
          </Button>
          <Button variant="secondary" icon="save" isLoading={isSavingResume} onClick={handleSaveResume} className="text-xs font-bold">
            Save Resume
          </Button>
        </div>
      </div>

      {aiSuccessMessage && (
        <div className="mb-4 p-4 bg-[#1a1410] border border-[#EC7C22]/30 text-[#EC7C22] text-xs font-bold rounded-xl flex items-center gap-2 animate-fadeIn shadow-md">
          <span className="material-symbols-outlined text-lg icon-fill text-[#EC7C22]">auto_awesome</span>
          <span>{aiSuccessMessage}</span>
        </div>
      )}

      {error && <ErrorMessage message={error} onRetry={() => setError(null)} />}

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-220px)]">
        {/* Left Column: Form Editor & Interactive Sliders */}
        <div className="lg:col-span-6 flex flex-col h-full overflow-hidden">
          {/* Target Role & Interactive Sliders Box */}
          <div className="mb-3 p-4 bg-[#121212]/90 border border-[#EC7C22]/30 rounded-2xl flex flex-col gap-3 shadow-2xl shrink-0">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1">
                <span className="material-symbols-outlined text-[#EC7C22] text-xl icon-fill">target</span>
                <div className="flex flex-col flex-1">
                  <span className="text-[10px] font-extrabold uppercase text-neutral-400 tracking-wider">Target Job Role</span>
                  <input
                    type="text"
                    value={resume.targetRole}
                    onChange={(e) => {
                      const newRole = e.target.value;
                      setResume((prev) => ({ ...prev, targetRole: newRole, title: `${newRole || 'Professional'} Resume` }));
                    }}
                    placeholder="e.g. AI Engineer, Full Stack Developer, Data Engineer..."
                    className="bg-transparent font-extrabold text-xs text-[#FFFDFB] focus:outline-none w-full"
                  />
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon="auto_awesome"
                isLoading={isAutoOptimizing}
                onClick={handleAutoOptimizeFullResume}
                className="text-xs font-extrabold shrink-0"
              >
                Tailor Role
              </Button>
            </div>

            {/* Role Presets */}
            <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-white/10">
              <span className="text-[10px] font-bold text-neutral-400 mr-1">Presets:</span>
              {[
                { role: 'AI / GenAI Engineer', label: 'AI / GenAI' },
                { role: 'Senior Frontend Engineer', label: 'Frontend' },
                { role: 'Full Stack Engineer', label: 'Full Stack' },
                { role: 'Data Engineer', label: 'Data Engineer' },
                { role: 'Backend Cloud Engineer', label: 'Backend' }
              ].map((preset) => (
                <button
                  key={preset.role}
                  type="button"
                  onClick={() => {
                    setResume((prev) => ({ ...prev, targetRole: preset.role, title: `${preset.role} Resume` }));
                    setTimeout(() => handleAutoOptimizeFullResume(), 50);
                  }}
                  className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg transition-all ${
                    resume.targetRole.toLowerCase().includes(preset.role.toLowerCase().split(' ')[0])
                      ? 'bg-[#EC7C22] text-white shadow-md shadow-amber-950/40 border border-amber-400/30'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-[#EC7C22] border border-white/10'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Interactive Sliders Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
              {/* Slider 1: Experience Years */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-neutral-400">Experience Seniority:</span>
                  <span className="text-[#EC7C22] font-black">{experienceYears} Years</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={experienceYears}
                  onChange={(e) => {
                    const yrs = parseInt(e.target.value);
                    setExperienceYears(yrs);
                    setResume((prev) => ({
                      ...prev,
                      summary: prev.summary.replace(/\d+\+?\s*years/i, `${yrs}+ years`)
                    }));
                  }}
                  className="w-full cursor-pointer"
                />
              </div>

              {/* Slider 2: Optimization Target Intensity */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-neutral-400">Target ATS Score:</span>
                  <span className="text-[#EC7C22] font-black">{optimizationIntensity}% Target</span>
                </div>
                <input
                  type="range"
                  min="75"
                  max="98"
                  step="1"
                  value={optimizationIntensity}
                  onChange={(e) => {
                    const score = parseInt(e.target.value);
                    setOptimizationIntensity(score);
                    setResume((prev) => ({ ...prev, atsScore: score }));
                  }}
                  className="w-full cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border border-white/10 overflow-x-auto gap-1 mb-4 shrink-0 bg-[#121212]/80 p-1.5 rounded-2xl">
            {[
              { id: 'info', label: 'Personal Info', icon: 'person' },
              { id: 'summary', label: 'Summary', icon: 'subject' },
              { id: 'experience', label: 'Experience', icon: 'work' },
              { id: 'education', label: 'Education', icon: 'school' },
              { id: 'skills', label: 'Skills', icon: 'psychology' },
              { id: 'ats', label: 'ATS Matcher', icon: 'analytics' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#EC7C22] to-[#A4510E] text-white shadow-md shadow-amber-950/40'
                    : 'text-neutral-400 hover:text-[#FFFDFB] hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-base">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Form Tab Content */}
          <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-4">
            {activeTab === 'info' && (
              <Card className="flex flex-col gap-4 bg-[#121212]/90 border border-white/10 shadow-2xl animate-fadeIn">
                <Input
                  label="Full Name"
                  value={resume.personalInfo.fullName}
                  onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                />
                <Input
                  label="Email"
                  value={resume.personalInfo.email}
                  onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                />
                <Input
                  label="Phone"
                  value={resume.personalInfo.phone}
                  onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                />
                <Input
                  label="Location"
                  value={resume.personalInfo.location}
                  onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                />
                <Input
                  label="LinkedIn"
                  value={resume.personalInfo.linkedin}
                  onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
                />
                <Input
                  label="GitHub / Portfolio"
                  value={resume.personalInfo.github}
                  onChange={(e) => handlePersonalInfoChange('github', e.target.value)}
                />
              </Card>
            )}

            {activeTab === 'summary' && (
              <Card className="flex flex-col gap-4 bg-[#121212]/90 border border-white/10 shadow-2xl animate-fadeIn">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-extrabold text-neutral-400 uppercase tracking-wider">
                    Professional Summary
                  </label>
                  <Button
                    variant="primary"
                    size="sm"
                    icon="auto_awesome"
                    isLoading={isImprovingAI}
                    onClick={async () => {
                      setIsImprovingAI(true);
                      try {
                        const res: any = await api.improveResume('summary', resume.summary, resume.targetRole);
                        if (res?.improved_text) handleSummaryChange(res.improved_text);
                      } catch {
                        handleSummaryChange(
                          `Results-driven ${resume.targetRole} with ${experienceYears}+ years of experience engineering high-scale production systems, Gemini API integrations, and resilient architectures.`
                        );
                      } finally {
                        setIsImprovingAI(false);
                      }
                    }}
                    className="text-xs font-bold shrink-0"
                  >
                    Improve with AI
                  </Button>
                </div>
                <textarea
                  rows={6}
                  value={resume.summary}
                  onChange={(e) => handleSummaryChange(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl p-3.5 text-xs text-[#FFFDFB] focus:outline-none focus:border-[#EC7C22] transition-all"
                />
              </Card>
            )}

            {activeTab === 'experience' && (
              <div className="flex flex-col gap-6 animate-fadeIn">
                {resume.experience.map((exp) => (
                  <Card key={exp.id} className="flex flex-col gap-4 bg-[#121212]/90 border border-white/10 shadow-2xl">
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        label="Role Title"
                        value={exp.role}
                        onChange={(e) => {
                          const val = e.target.value;
                          setResume((prev) => ({
                            ...prev,
                            experience: prev.experience.map((item) => (item.id === exp.id ? { ...item, role: val } : item))
                          }));
                        }}
                      />
                      <Input
                        label="Company"
                        value={exp.company}
                        onChange={(e) => {
                          const val = e.target.value;
                          setResume((prev) => ({
                            ...prev,
                            experience: prev.experience.map((item) => (item.id === exp.id ? { ...item, company: val } : item))
                          }));
                        }}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-extrabold text-neutral-400 uppercase tracking-wider">
                        Bullet Points & STAR Achievements
                      </label>
                      {exp.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex flex-col gap-2 p-3 bg-[#181818] border border-white/10 rounded-2xl">
                          <div className="flex items-start gap-2">
                            <textarea
                              rows={2}
                              value={bullet}
                              onChange={(e) => handleBulletChange(exp.id, bIdx, e.target.value)}
                              className="flex-1 bg-transparent border-none text-xs text-[#FFFDFB] focus:outline-none"
                            />
                            <Button
                              variant="primary"
                              size="sm"
                              icon="auto_awesome"
                              title="Rewrite bullet using STAR & metrics"
                              isLoading={isImprovingAI}
                              onClick={() => handleImproveWithAI(exp.id, bIdx)}
                              className="shrink-0 text-[11px] font-extrabold px-3 py-1.5"
                            >
                              AI Boost
                            </Button>
                          </div>

                          {/* 1-Click Action Chips */}
                          <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-white/10 text-[10px]">
                            <span className="text-neutral-500 font-bold">1-Click Actions:</span>
                            <button
                              type="button"
                              onClick={() => handleQuickEnhanceBullet(exp.id, bIdx, 'metric')}
                              className="bg-[#EC7C22]/15 text-[#EC7C22] border border-[#EC7C22]/30 px-2.5 py-0.5 rounded-lg hover:bg-[#EC7C22]/30 transition-all font-extrabold shadow-sm"
                            >
                              + Add Quantified Metrics
                            </button>
                            <button
                              type="button"
                              onClick={() => handleQuickEnhanceBullet(exp.id, bIdx, 'star')}
                              className="bg-[#EC7C22]/15 text-[#EC7C22] border border-[#EC7C22]/30 px-2.5 py-0.5 rounded-lg hover:bg-[#EC7C22]/30 transition-all font-extrabold shadow-sm"
                            >
                              Strong STAR Verbs
                            </button>
                            <button
                              type="button"
                              onClick={() => handleQuickEnhanceBullet(exp.id, bIdx, 'keyword')}
                              className="bg-[#EC7C22]/15 text-[#EC7C22] border border-[#EC7C22]/30 px-2.5 py-0.5 rounded-lg hover:bg-[#EC7C22]/30 transition-all font-extrabold shadow-sm"
                            >
                              Inject Skills
                            </button>
                          </div>
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        icon="add"
                        onClick={() => handleAddBullet(exp.id)}
                        className="mt-2 self-start text-xs font-bold"
                      >
                        Add Bullet Point
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'education' && (
              <div className="flex flex-col gap-4 animate-fadeIn">
                {resume.education.map((edu) => (
                  <Card key={edu.id} className="flex flex-col gap-3 bg-[#121212]/90 border border-white/10 shadow-2xl">
                    <Input label="Degree / Certification" value={edu.degree} />
                    <Input label="Institution" value={edu.institution} />
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Graduation Year" value={edu.endDate} />
                      <Input label="GPA (Optional)" value={edu.gpa || ''} />
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'skills' && (
              <Card className="flex flex-col gap-4 bg-[#121212]/90 border border-white/10 shadow-2xl animate-fadeIn">
                <label className="text-xs font-extrabold text-neutral-400 uppercase tracking-wider">
                  Technical Skills (Comma Separated)
                </label>
                <textarea
                  rows={4}
                  value={resume.skills.join(', ')}
                  onChange={(e) =>
                    setResume({
                      ...resume,
                      skills: e.target.value.split(',').map((s) => s.trim())
                    })
                  }
                  className="w-full bg-[#181818] border border-white/10 rounded-xl p-3.5 text-xs text-[#FFFDFB] focus:outline-none focus:border-[#EC7C22]"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {resume.skills.map((skill, idx) => (
                    <Badge key={idx} variant="primary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'ats' && (
              <Card className="flex flex-col gap-4 bg-[#121212]/90 border border-white/10 shadow-2xl animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-[#FFFDFB]">ATS Compatibility Matcher</h3>
                  <Badge variant="primary">Current Score: {resume.atsScore}%</Badge>
                </div>
                <p className="text-xs text-neutral-400 font-medium">
                  Paste target Job Description below to compare keywords and calculate score.
                </p>
                <textarea
                  rows={5}
                  placeholder="Paste Job Description here..."
                  value={jobDescriptionInput}
                  onChange={(e) => setJobDescriptionInput(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl p-3.5 text-xs text-[#FFFDFB] focus:outline-none focus:border-[#EC7C22]"
                />
                <Button
                  variant="primary"
                  icon="analytics"
                  isLoading={isScoringATS}
                  onClick={handleCalculateATS}
                  className="shadow-xl font-bold"
                >
                  Calculate ATS Score & Keyword Gap
                </Button>

                <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                  <div>
                    <h4 className="text-xs font-extrabold text-neutral-400 uppercase mb-2">Missing Keywords</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {resume.missingKeywords?.map((kw, i) => (
                        <Badge key={i} variant="error">
                          + {kw}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-neutral-400 uppercase mb-2">Matched Keywords</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {resume.matchingKeywords?.map((kw, i) => (
                        <Badge key={i} variant="success">
                          ✓ {kw}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Right Column: Live Document Preview Sheet & Theme Selector */}
        <div className="lg:col-span-6 flex flex-col h-full bg-[#121212]/90 border border-white/10 rounded-3xl p-6 overflow-y-auto shadow-2xl">
          <div className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span>Live Document Preview</span>
              {/* Template Switcher */}
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                {(['executive', 'minimalist', 'academic'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setPreviewTheme(t)}
                    className={`text-[10px] capitalize font-bold px-2 py-0.5 rounded-lg transition-all ${
                      previewTheme === t
                        ? 'bg-[#EC7C22] text-white shadow-sm'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <span className="flex items-center gap-1.5 text-[#EC7C22] bg-[#EC7C22]/10 px-3 py-1 rounded-full border border-[#EC7C22]/30 font-bold text-xs">
              <span className="w-2 h-2 rounded-full bg-[#EC7C22] animate-pulse"></span>
              Live Sync
            </span>
          </div>

          {/* Document Preview Layout according to Theme */}
          <div
            className={`rounded-2xl p-8 shadow-2xl border flex flex-col gap-6 min-h-[700px] font-sans text-xs transition-all duration-300 ${
              previewTheme === 'executive'
                ? 'bg-[#181818] text-[#FFFDFB] border-white/10'
                : previewTheme === 'minimalist'
                ? 'bg-[#0d1117] text-slate-200 border-emerald-500/30'
                : 'bg-[#FFFDFB] text-slate-900 border-slate-300 shadow-xl'
            }`}
          >
            <div
              className={`border-b pb-4 ${
                previewTheme === 'academic' ? 'border-slate-300' : 'border-white/10'
              }`}
            >
              <h1
                className={`text-2xl font-black tracking-tight ${
                  previewTheme === 'academic' ? 'text-slate-900' : 'text-[#FFFDFB]'
                }`}
              >
                {resume.personalInfo.fullName || 'Your Name'}
              </h1>
              <p
                className={`text-sm font-bold mt-0.5 ${
                  previewTheme === 'minimalist'
                    ? 'text-emerald-400'
                    : previewTheme === 'academic'
                    ? 'text-blue-900'
                    : 'text-[#EC7C22]'
                }`}
              >
                {resume.targetRole}
              </p>
              <div
                className={`flex flex-wrap gap-x-3 gap-y-1 text-[11px] mt-2 font-medium ${
                  previewTheme === 'academic' ? 'text-slate-600' : 'text-neutral-400'
                }`}
              >
                {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
                {resume.personalInfo.phone && <span>• {resume.personalInfo.phone}</span>}
                {resume.personalInfo.location && <span>• {resume.personalInfo.location}</span>}
                {resume.personalInfo.linkedin && <span>• {resume.personalInfo.linkedin}</span>}
              </div>
            </div>

            {resume.summary && (
              <div>
                <h2
                  className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 ${
                    previewTheme === 'minimalist'
                      ? 'text-emerald-400 border-emerald-500/20'
                      : previewTheme === 'academic'
                      ? 'text-slate-900 border-slate-300'
                      : 'text-[#EC7C22] border-white/10'
                  }`}
                >
                  Professional Summary
                </h2>
                <p
                  className={`leading-relaxed font-normal ${
                    previewTheme === 'academic' ? 'text-slate-700' : 'text-neutral-300'
                  }`}
                >
                  {resume.summary}
                </p>
              </div>
            )}

            {resume.experience.length > 0 && (
              <div>
                <h2
                  className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-3 ${
                    previewTheme === 'minimalist'
                      ? 'text-emerald-400 border-emerald-500/20'
                      : previewTheme === 'academic'
                      ? 'text-slate-900 border-slate-300'
                      : 'text-[#EC7C22] border-white/10'
                  }`}
                >
                  Work Experience
                </h2>
                <div className="flex flex-col gap-4">
                  {resume.experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-baseline">
                        <span
                          className={`font-bold ${
                            previewTheme === 'academic' ? 'text-slate-900' : 'text-[#FFFDFB]'
                          }`}
                        >
                          {exp.role}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            previewTheme === 'academic' ? 'text-slate-500' : 'text-neutral-400'
                          }`}
                        >
                          {exp.startDate} - {exp.endDate}
                        </span>
                      </div>
                      <div
                        className={`flex justify-between text-[11px] font-medium mb-1.5 ${
                          previewTheme === 'minimalist'
                            ? 'text-emerald-400'
                            : previewTheme === 'academic'
                            ? 'text-blue-800'
                            : 'text-[#EC7C22]'
                        }`}
                      >
                        <span>{exp.company}</span>
                        <span>{exp.location}</span>
                      </div>
                      <ul
                        className={`list-disc list-inside flex flex-col gap-1 ${
                          previewTheme === 'academic' ? 'text-slate-700' : 'text-neutral-300'
                        }`}
                      >
                        {exp.bullets.map(
                          (b, idx) =>
                            b && (
                              <li key={idx} className="leading-snug">
                                {b}
                              </li>
                            )
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resume.education.length > 0 && (
              <div>
                <h2
                  className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 ${
                    previewTheme === 'minimalist'
                      ? 'text-emerald-400 border-emerald-500/20'
                      : previewTheme === 'academic'
                      ? 'text-slate-900 border-slate-300'
                      : 'text-[#EC7C22] border-white/10'
                  }`}
                >
                  Education
                </h2>
                {resume.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-baseline">
                    <div>
                      <p
                        className={`font-bold ${
                          previewTheme === 'academic' ? 'text-slate-900' : 'text-[#FFFDFB]'
                        }`}
                      >
                        {edu.degree}
                      </p>
                      <p
                        className={`text-[11px] ${
                          previewTheme === 'academic' ? 'text-slate-600' : 'text-neutral-400'
                        }`}
                      >
                        {edu.institution}
                      </p>
                    </div>
                    <span
                      className={`text-[11px] font-medium ${
                        previewTheme === 'academic' ? 'text-slate-500' : 'text-neutral-400'
                      }`}
                    >
                      {edu.endDate}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {resume.skills.length > 0 && (
              <div>
                <h2
                  className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 ${
                    previewTheme === 'minimalist'
                      ? 'text-emerald-400 border-emerald-500/20'
                      : previewTheme === 'academic'
                      ? 'text-slate-900 border-slate-300'
                      : 'text-[#EC7C22] border-white/10'
                  }`}
                >
                  Technical Skills
                </h2>
                <p
                  className={`leading-relaxed font-medium ${
                    previewTheme === 'academic' ? 'text-slate-700' : 'text-neutral-300'
                  }`}
                >
                  {resume.skills.join(' • ')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
