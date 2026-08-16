# CareerAI — AI Career Copilot Platform

CareerAI is a production-ready, full-stack web application designed for automated resume bullet point enhancement, ATS keyword matching, AI-guided STAR mock interviews, and vector-compatibility job discovery.

Built with **React (Vite) + Tailwind CSS**, **FastAPI (Python)**, **Supabase (Postgres & Auth)**, and **Google Gemini API**.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS (1:1 design system tokens from `DESIGN.md`), React Router DOM.
- **Backend**: Python 3.10+, FastAPI, Uvicorn, Pydantic Settings, HTTPX.
- **Database & Auth**: Supabase Postgres & Supabase Auth.
- **AI Services**: Google Gemini API (`gemini-2.5-flash` for LLM rewriting/scoring, `text-embedding-004` for job matching).
- **Job Data**: Adzuna API / RapidAPI JSearch integration (with automatic fallback mock engine).

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+) & npm
- Python (v3.10+)

### 1. Environment Setup

Copy `.env.example` in the `backend/` directory to `.env`:

```bash
cd backend
cp .env.example .env
```

Set your API keys inside `backend/.env`:
- `GEMINI_API_KEY`: Google Gemini API Key
- `SUPABASE_URL` & `SUPABASE_KEY`: Supabase project credentials
- `ADZUNA_APP_ID` & `ADZUNA_APP_KEY`: Adzuna Job Search API credentials

*(Note: The app contains graceful fallback mock engines so it runs seamlessly even before live API keys are inserted).*

---

### 2. Backend Setup & Launch

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Run backend API server
python main.py
# Server will start at http://localhost:8000
```

To run API test suite:
```bash
python test_api.py
```

---

### 3. Frontend Setup & Launch

```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Start Vite dev server
npm run dev
# Application will run at http://localhost:3000
```

---

## 📊 Database Setup (Supabase)

Execute the DDL script located at `backend/schema.sql` inside your Supabase SQL Editor:
- `users`: User profiles and settings
- `resumes`: Stored resumes with ATS score and bullet points
- `interview_sessions`: Mock interview question history & STAR scores
- `job_matches` & `saved_jobs`: Vector match scores and saved job postings

---

## 🧪 Visual Verification & Testing

- All 5 static screens (`Dashboard`, `Resume Builder`, `Interview Prep`, `Job Search`, `Settings`) match their respective `screen.png` designs 1:1.
- All screens handle **Loading**, **Empty**, and **Error** states explicitly.
- Form inputs validate required fields and display real error toasts.
