export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  targetRole: string;
  experienceLevel: string;
  location: string;
  bio: string;
  avatarUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface ResumeData {
  id?: string;
  title: string;
  targetRole: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  atsScore?: number;
  missingKeywords?: string[];
  matchingKeywords?: string[];
  feedbackTips?: string[];
  updatedAt?: string;
}

export interface InterviewMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  evaluation?: {
    score: number;
    starBreakdown: {
      situation: number;
      task: number;
      action: number;
      result: number;
    };
    strengths: string[];
    improvements: string[];
    sampleBetterAnswer: string;
  };
}

export interface InterviewSession {
  id: string;
  targetRole: string;
  companyName: string;
  experienceLevel: string;
  questions: string[];
  currentQuestionIndex: number;
  messages: InterviewMessage[];
  scoreAvg: number;
  createdAt: string;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string; // 'Full-time' | 'Remote' | 'Contract'
  description: string;
  postedDate: string;
  matchScore: number; // 0-100
  matchReason: string;
  url: string;
  isSaved?: boolean;
}

export interface ActivityItem {
  id: string;
  type: 'resume_update' | 'interview_completed' | 'job_saved' | 'ats_check';
  title: string;
  description: string;
  timestamp: string;
  icon: string;
}

export interface DashboardStats {
  resumeAtsScore: number;
  interviewsCompleted: number;
  jobMatchesCount: number;
  savedJobsCount: number;
  recentActivities: ActivityItem[];
}
