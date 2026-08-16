# CareerAI System Architecture & Data Flow

CareerAI is a production-ready, full-stack AI career copilot platform designed for automated resume optimization, interactive STAR-method mock interviews, and vector-similarity job matching.

---

## 1. High-Level Architecture Diagram

```
+-----------------------------------------------------------------------+
|                         Frontend (React + Vite)                      |
|                                                                       |
|  [Dashboard] [ResumeBuilder] [InterviewPrep] [JobSearch] [Settings]  |
|                                                                       |
|                       State & AuthContext (Supabase)                  |
+----------------------------------- shadow-sm -------------------------+
                                    |
                                HTTP / JSON REST
                                    v
+-----------------------------------------------------------------------+
|                         Backend (FastAPI Python)                      |
|                                                                       |
|  [Auth Router] [Resume Router] [Interview Router] [Jobs Router]       |
|                                                                       |
|                 Core Security (JWT Bearer Verification)               |
+-----------------------------------------------------------------------+
           |                                  |
           v                                  v
+-----------------------+          +-----------------------+
|  Google Gemini API    |          |  Supabase Postgres DB |
|  - Gemini 2.5 Flash   |          |  - users / resumes    |
|  - Embeddings-004     |          |  - interview_sessions |
|  - STAR Scorer        |          |  - saved_jobs         |
+-----------------------+          +-----------------------+
                                              |
                                              v
                                   +--------------------+
                                   | Adzuna / JSearch   |
                                   | Live Job Listings  |
                                   +--------------------+
```

---

## 2. Directory Structure

```
stitch_careerai_platform_design_system/
├── frontend/                     # React 18 + Vite + Tailwind CSS
│   ├── index.html                # Inter font & Material Symbols Outlined
│   ├── tailwind.config.js        # DESIGN.md design system tokens (colors, font, spacing)
│   └── src/
│       ├── components/
│       │   ├── layout/           # Sidebar (260px), TopBar, MainLayout
│       │   └── ui/               # Button, Card, Modal, Input, Badge, LoadingSpinner, EmptyState, ErrorMessage
│       ├── context/              # AuthContext & Supabase session state
│       ├── pages/                # Dashboard, ResumeBuilder, InterviewPrep, JobSearch, Settings, Login, Signup
│       ├── services/             # API client & HTTP fetch wrappers
│       └── types/                # TypeScript domain models
├── backend/                      # Python FastAPI Application
│   ├── main.py                   # FastAPI application entry point
│   ├── requirements.txt          # Python dependencies
│   ├── schema.sql                # Supabase Postgres DDL
│   ├── .env.example              # Environment variables template
│   ├── core/
│   │   ├── config.py             # Pydantic Settings
│   │   └── security.py           # JWT Authentication Middleware
│   ├── models/                   # Pydantic Request/Response DTO models
│   ├── services/
│   │   ├── gemini_client.py      # Google Gemini API AI wrapper
│   │   └── job_api_client.py     # Adzuna / JSearch API Client
│   └── routers/                  # Modular domain routers (/auth, /resume, /interview, /jobs, /dashboard, /settings)
```

---

## 3. Database Schema Overview (Supabase Postgres)

1. **`users`**: User profiles (id, email, full_name, target_role, experience_level, location, bio, avatar_url).
2. **`resumes`**: Stored user resumes (id, user_id, title, personal_info JSON, summary, experience JSON, education JSON, skills JSON, ats_score).
3. **`interview_sessions`**: Session history (id, user_id, target_role, company_name, questions JSON, current_question_index, messages JSON, score_avg).
4. **`saved_jobs`**: Bookmarked job postings (id, user_id, job_id, job_data JSON, saved_at).

---

## 4. API Endpoints Reference

| Domain | Method | Endpoint | Description |
|---|---|---|---|
| **Auth** | POST | `/api/auth/signup` | Registers new user session |
| **Auth** | POST | `/api/auth/login` | Authenticates user & returns token |
| **Auth** | GET | `/api/auth/me` | Returns current user profile |
| **Resume** | GET | `/api/resume` | Retrieves saved resume data |
| **Resume** | POST | `/api/resume/save` | Persists user resume data |
| **Resume** | POST | `/api/resume/improve` | Calls Gemini to rewrite summary/bullets using STAR framework |
| **Resume** | POST | `/api/resume/ats-score` | Compares resume against job description & returns missing keywords |
| **Resume** | POST | `/api/resume/export-pdf` | Exports printable HTML/PDF document stream |
| **Interview** | POST | `/api/interview/start` | Generates 5 role-tailored questions via Gemini |
| **Interview** | POST | `/api/interview/answer` | Evaluates response on STAR metrics & returns scoring breakdown |
| **Interview** | GET | `/api/interview/history` | Retrieves interview session history |
| **Jobs** | GET | `/api/jobs/search` | Queries live job listings via Adzuna |
| **Jobs** | POST | `/api/jobs/match` | Computes cosine similarity match score & match reasoning |
| **Jobs** | POST | `/api/jobs/save` | Saves job posting |
| **Jobs** | GET | `/api/jobs/saved` | Retrieves saved job listings |
| **Dashboard**| GET | `/api/dashboard/stats` | Aggregates ATS score, interviews practiced, and activity stream |
| **Settings** | GET | `/api/settings/profile` | Fetches user profile settings |
| **Settings** | PUT | `/api/settings/profile` | Updates user profile settings |
| **Settings** | POST | `/api/settings/resume-upload` | Uploads and parses primary resume document |
