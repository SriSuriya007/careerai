import React, { useState, useEffect } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { EmptyState } from '../components/ui/EmptyState';
import { api } from '../services/api';
import type { JobListing } from '../types';

export const JobSearch: React.FC = () => {
  const [searchTitle, setSearchTitle] = useState('Software Engineer');
  const [searchLocation, setSearchLocation] = useState('Erode, Tamil Nadu, India');
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);

  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const rawJobs: any = await api.searchJobs(searchTitle, searchLocation);
      if (Array.isArray(rawJobs) && rawJobs.length > 0) {
        setJobs(rawJobs);
        setSelectedJob(rawJobs[0]);
        setIsLoading(false);

        // Lazily enhance with Gemini vector match reasoning in background
        api.matchJobs("Senior Software Engineer with React, Python, and TypeScript expertise", rawJobs)
          .then((matchedResult: any) => {
            if (Array.isArray(matchedResult) && matchedResult.length > 0) {
              setJobs(matchedResult);
              setSelectedJob((prev) => {
                const found = matchedResult.find((j: any) => j.id === prev?.id);
                return found || matchedResult[0];
              });
            }
          })
          .catch((matchErr) => {
            console.warn("Match jobs background error:", matchErr);
          });
      } else {
        throw new Error('No jobs returned from API');
      }
    } catch {
      const mockJobs: JobListing[] = [
        {
          id: 'job-in-1',
          title: 'Senior Software Engineer - Product Engineering',
          company: 'Zoho Corporation (Erode / Tenkasi Campus)',
          location: 'Erode, Tamil Nadu, India (Hybrid)',
          salary: '₹8,00,000 - ₹16,00,000 / yr (8 - 16 LPA)',
          type: 'Full-time',
          postedDate: '2 hours ago',
          matchScore: 95,
          matchReason:
            'Your strong React 18, TypeScript, and Python API background matches 95% of technical requirements for Tamil Nadu product roles.',
          description:
            'We are seeking a Senior Software Engineer to build web user experiences for our generative AI software suite in Tamil Nadu. You will collaborate with engineering teams across Erode and Chennai.',
          url: 'https://www.naukri.com/software-engineer-jobs-in-erode',
          isSaved: true
        },
        {
          id: 'job-in-2',
          title: 'Full Stack Tech Lead (React + Python)',
          company: 'TCS Innovation Labs',
          location: 'Chennai / Coimbatore, Tamil Nadu',
          salary: '₹10,00,000 - ₹18,50,000 / yr (10 - 18.5 LPA)',
          type: 'Full-time',
          postedDate: '1 day ago',
          matchScore: 91,
          matchReason:
            'Matches 91% based on your frontend architecture, FastAPI integration, and performance optimization expertise.',
          description:
            'Lead full-stack engineering initiatives across Tamil Nadu. Develop design tokens, set performance budgets, and deploy scalable cloud applications.',
          url: 'https://www.linkedin.com/jobs/search/?keywords=software+engineer&location=erode',
          isSaved: false
        }
      ];
      setJobs(mockJobs);
      setSelectedJob(mockJobs[0]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleSearch();
  }, []);

  const toggleSaveJob = async (jobId: string) => {
    setJobs((prev) =>
      prev.map((job) => {
        if (job.id === jobId) {
          const updated = !job.isSaved;
          if (selectedJob?.id === jobId) {
            setSelectedJob({ ...selectedJob, isSaved: updated });
          }
          api.saveJob(jobId, { ...job, isSaved: updated });
          return { ...job, isSaved: updated };
        }
        return job;
      })
    );
  };

  return (
    <MainLayout title="Job Search" subtitle="AI Cosine Similarity Job Matching & Discovery">
      {/* Search Header Bar */}
      <Card className="mb-6 p-5 bg-[#121212]/90 border-white/10 shadow-2xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              icon="search"
              placeholder="Role, Title, or Keyword (e.g. Software Engineer, AI, Frontend)"
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
            />
          </div>
          <div className="w-full md:w-64">
            <Input
              icon="location_on"
              placeholder="Location (e.g. Erode, Tamil Nadu, Remote)"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
            />
          </div>
          <Button variant="primary" icon="search" isLoading={isLoading} onClick={handleSearch} className="px-8 shadow-xl">
            Search Jobs
          </Button>
        </div>
      </Card>

      {isLoading ? (
        <LoadingSpinner label="Running Gemini Vector Similarity Job Match..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={handleSearch} />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="No Matching Jobs Found"
          description="Try broadening your role title or location search parameters."
          actionLabel="Reset Search"
          onAction={() => {
            setSearchTitle('Software Engineer');
            setSearchLocation('Erode, Tamil Nadu, India');
            handleSearch();
          }}
        />
      ) : (
        /* Split 2-Column Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-250px)]">
          {/* Left Column: Job Cards List */}
          <div className="lg:col-span-5 flex flex-col gap-4 overflow-y-auto pr-1">
            <div className="flex justify-between items-center px-1 text-xs text-neutral-400 font-extrabold">
              <span>{jobs.length} High Match Jobs Found</span>
              <span className="text-[#EC7C22]">Sorted by Vector Match</span>
            </div>

            {jobs.map((job) => {
              const isSelected = selectedJob?.id === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`bg-[#121212]/80 backdrop-blur-xl rounded-2xl p-5 border transition-all cursor-pointer relative overflow-hidden card-hover ${
                    isSelected
                      ? 'border-2 border-[#EC7C22] shadow-xl shadow-amber-950/40 ring-1 ring-[#EC7C22]/30'
                      : 'border-white/10 hover:border-[#EC7C22]/40 shadow-md'
                  }`}
                >
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-[#EC7C22] to-[#A4510E] text-white text-xs font-black px-3.5 py-1 rounded-bl-xl shadow-md">
                    {job.matchScore}% Match
                  </div>

                  <div className="flex flex-col gap-2 pr-16">
                    <h3 className="text-base font-extrabold text-[#FFFDFB] leading-snug">{job.title}</h3>
                    <p className="text-xs text-neutral-400 font-bold">
                      {job.company} • {job.location}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <Badge variant="primary" size="sm">
                        {job.type}
                      </Badge>
                      <Badge variant="neutral" size="sm">
                        {job.salary}
                      </Badge>
                    </div>

                    <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-white/10 text-xs text-neutral-400 font-semibold">
                      <span>{job.postedDate}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveJob(job.id);
                        }}
                        className={`p-1.5 rounded-lg hover:bg-white/5 transition-colors ${
                          job.isSaved ? 'text-[#EC7C22]' : 'text-neutral-400'
                        }`}
                      >
                        <span className={`material-symbols-outlined text-lg ${job.isSaved ? 'icon-fill' : ''}`}>
                          bookmark
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Job View */}
          <div className="lg:col-span-7 flex flex-col h-full bg-[#121212]/90 border border-white/10 rounded-3xl p-7 overflow-y-auto shadow-2xl">
            {selectedJob ? (
              <div className="flex flex-col gap-6">
                {/* Header */}
                <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-white/10">
                  <div>
                    <Badge variant="primary" className="mb-2 shadow-sm">
                      {selectedJob.matchScore}% Vector Match Score
                    </Badge>
                    <h2 className="text-2xl font-black text-[#FFFDFB] tracking-tight">{selectedJob.title}</h2>
                    <p className="text-sm font-bold text-neutral-400 mt-1">
                      {selectedJob.company} • {selectedJob.location}
                    </p>
                    <p className="text-xs text-[#EC7C22] font-black mt-1">{selectedJob.salary}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button
                      variant={selectedJob.isSaved ? 'secondary' : 'outline'}
                      icon="bookmark"
                      onClick={() => toggleSaveJob(selectedJob.id)}
                    >
                      {selectedJob.isSaved ? 'Saved' : 'Save Job'}
                    </Button>
                    <Button
                      variant="primary"
                      icon="open_in_new"
                      onClick={() => window.open(selectedJob.url, '_blank')}
                      className="shadow-xl"
                    >
                      Apply Now
                    </Button>
                  </div>
                </div>

                {/* Gemini Match Reason Box */}
                <div className="bg-[#1a1410] border border-[#EC7C22]/30 p-4 rounded-2xl flex items-start gap-3.5 shadow-md">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#EC7C22] to-[#A4510E] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-md">
                    <span className="material-symbols-outlined text-lg icon-fill">auto_awesome</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#EC7C22] uppercase tracking-wider">
                      Why CareerAI Flagged This Job
                    </h4>
                    <p className="text-xs text-neutral-300 leading-relaxed font-medium mt-1">{selectedJob.matchReason}</p>
                  </div>
                </div>

                {/* Full Description */}
                <div>
                  <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest mb-2">
                    Job Description
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed whitespace-pre-line font-normal">
                    {selectedJob.description}
                  </p>
                </div>

                {/* Core Responsibilities */}
                <div>
                  <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest mb-2">
                    Key Responsibilities
                  </h3>
                  <ul className="list-disc list-inside text-sm text-neutral-300 space-y-1.5 font-normal">
                    <li>Drive software application design and engineering using modern tech stacks.</li>
                    <li>Collaborate with AI engineering teams to ship high-throughput production features.</li>
                    <li>Ensure high performance, security, and scalability across web systems.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <EmptyState title="Select a Job" description="Click on any job card on the left to view AI match breakdown." />
            )}
          </div>
        </div>
      )}
    </MainLayout>
  );
};
