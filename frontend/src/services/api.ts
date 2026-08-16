const API_BASE_URL = 'http://localhost:8000/api';

async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('careerai_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorData.detail || errorData.message || `API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`[API Error] ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  // Auth
  login: (email: string, password?: string) =>
    fetchAPI<{ user: any; token: string; message: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: password || 'password' }),
    }),
  signup: (email: string, fullName: string, password?: string) =>
    fetchAPI<{ user: any; token: string; message: string }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, full_name: fullName, password: password || 'password' }),
    }),

  // Dashboard
  getDashboardStats: () => fetchAPI('/dashboard/stats'),

  // Resume
  getResume: () => fetchAPI('/resume'),
  saveResume: (data: any) => fetchAPI('/resume/save', { method: 'POST', body: JSON.stringify(data) }),
  autoOptimizeResume: (data: any) => fetchAPI('/resume/auto-optimize', { method: 'POST', body: JSON.stringify(data) }),
  improveResume: (sectionType: string, text: string, targetRole: string = 'Software Engineer') =>
    fetchAPI('/resume/improve', {
      method: 'POST',
      body: JSON.stringify({ section_type: sectionType, text, target_role: targetRole }),
    }),
  calculateATSScore: (resumeText: string, jobDescription: string) =>
    fetchAPI('/resume/ats-score', {
      method: 'POST',
      body: JSON.stringify({ resume_text: resumeText, job_description: jobDescription }),
    }),
  exportResumePDF: async (data: any) => {
    const token = localStorage.getItem('careerai_token');
    const response = await fetch(`${API_BASE_URL}/resume/export-pdf`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to generate resume export');
    }
    return await response.text();
  },

  // Interview Prep
  startInterview: (targetRole: string, companyName: string, experienceLevel: string) =>
    fetchAPI('/interview/start', {
      method: 'POST',
      body: JSON.stringify({
        target_role: targetRole,
        company_name: companyName,
        experience_level: experienceLevel,
      }),
    }),
  submitAnswer: (sessionId: string, question: string, answer: string) =>
    fetchAPI('/interview/answer', {
      method: 'POST',
      body: JSON.stringify({
        session_id: sessionId,
        question: question,
        answer: answer,
      }),
    }),

  // Job Search
  searchJobs: (title: string, location: string) =>
    fetchAPI(`/jobs/search?title=${encodeURIComponent(title)}&location=${encodeURIComponent(location)}`),
  matchJobs: (resumeText: string, jobs: any[]) =>
    fetchAPI('/jobs/match', {
      method: 'POST',
      body: JSON.stringify({ resume_text: resumeText, jobs }),
    }),
  saveJob: (jobId: string, jobData: any) =>
    fetchAPI('/jobs/save', {
      method: 'POST',
      body: JSON.stringify({ job_id: jobId, job_data: jobData }),
    }),
  getSavedJobs: () => fetchAPI('/jobs/saved'),

  // Settings
  getProfile: () => fetchAPI('/settings/profile'),
  updateProfile: (profile: any) =>
    fetchAPI('/settings/profile', { method: 'PUT', body: JSON.stringify(profile) }),
  uploadResumeFile: async (file: File) => {
    const token = localStorage.getItem('careerai_token');
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`${API_BASE_URL}/settings/resume-upload`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorData.detail || errorData.message || 'File upload failed');
    }
    return await response.json();
  },
};

