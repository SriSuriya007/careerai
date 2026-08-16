import asyncio
import httpx
from main import app

async def run_backend_endpoint_tests():
    print("=== Starting CareerAI Backend API Endpoint Test Suite ===")
    
    # Use httpx AsyncClient to test in-process ASGI app
    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        # 1. Health check
        res = await client.get("/")
        print(f"[GET /] Status: {res.status_code}, Body: {res.json()}")
        assert res.status_code == 200

        # 2. Auth Endpoints
        res = await client.post("/api/auth/login", json={"email": "alex.morgan@example.com", "password": "password123"})
        print(f"[POST /api/auth/login] Status: {res.status_code}")
        assert res.status_code == 200

        res = await client.post("/api/auth/signup", json={"email": "alex.morgan@example.com", "full_name": "Alex Morgan", "password": "password123"})
        print(f"[POST /api/auth/signup] Status: {res.status_code}")
        assert res.status_code == 200

        res = await client.get("/api/auth/me")
        print(f"[GET /api/auth/me] Status: {res.status_code}, Name: {res.json()['full_name']}")
        assert res.status_code == 200

        # 3. Dashboard Endpoints
        res = await client.get("/api/dashboard/stats")
        print(f"[GET /api/dashboard/stats] Status: {res.status_code}, ResumeScore: {res.json()['resumeAtsScore']}")
        assert res.status_code == 200

        # 4. Resume Endpoints
        res = await client.get("/api/resume")
        print(f"[GET /api/resume] Status: {res.status_code}, Title: {res.json()['title']}")
        assert res.status_code == 200

        resume_payload = res.json()
        res = await client.post("/api/resume/save", json={"title": "Test Resume", "targetRole": "Frontend Eng", "personalInfo": {}, "summary": "Test summary", "experience": [], "education": [], "skills": ["React"], "atsScore": 90})
        print(f"[POST /api/resume/save] Status: {res.status_code}")
        assert res.status_code == 200

        res = await client.post("/api/resume/improve", json={"section_type": "bullet", "text": "Built web app"})
        print(f"[POST /api/resume/improve] Status: {res.status_code}, Improved: {res.json()['improved_text'][:40]}...")
        assert res.status_code == 200

        res = await client.post("/api/resume/ats-score", json={"resume_text": "Experienced React Engineer", "job_description": "Looking for React developer"})
        print(f"[POST /api/resume/ats-score] Status: {res.status_code}, Score: {res.json()['score']}")
        assert res.status_code == 200

        res = await client.post("/api/resume/export-pdf", json={"title": "Test PDF", "targetRole": "Frontend Eng", "personalInfo": {"fullName": "Alex Morgan"}, "summary": "Test summary", "experience": [], "education": [], "skills": ["React"], "atsScore": 90})
        print(f"[POST /api/resume/export-pdf] Status: {res.status_code}, Length: {len(res.text)}")
        assert res.status_code == 200

        # 5. Interview Endpoints
        res = await client.post("/api/interview/start", json={"target_role": "Frontend Engineer", "company_name": "TechCorp"})
        print(f"[POST /api/interview/start] Status: {res.status_code}, SessionID: {res.json()['session_id']}")
        assert res.status_code == 200

        res = await client.post("/api/interview/answer", json={"session_id": "sess_123", "question": "Tell me about React", "answer": "I built a high-performance React application using hooks and lazy loading which reduced load times by 40%."})
        print(f"[POST /api/interview/answer] Status: {res.status_code}, Score: {res.json()['evaluation']['score']}")
        assert res.status_code == 200

        res = await client.get("/api/interview/history")
        print(f"[GET /api/interview/history] Status: {res.status_code}, Count: {len(res.json())}")
        assert res.status_code == 200

        # 6. Job Search Endpoints
        res = await client.get("/api/jobs/search?title=Frontend&location=San%20Francisco")
        print(f"[GET /api/jobs/search] Status: {res.status_code}, Count: {len(res.json())}")
        assert res.status_code == 200

        jobs_data = res.json()
        res = await client.post("/api/jobs/match", json={"resume_text": "React Engineer with TypeScript experience", "jobs": jobs_data})
        print(f"[POST /api/jobs/match] Status: {res.status_code}, Matched Count: {len(res.json())}")
        assert res.status_code == 200

        res = await client.post("/api/jobs/save", json={"job_id": "job-1", "job_data": jobs_data[0]})
        print(f"[POST /api/jobs/save] Status: {res.status_code}")
        assert res.status_code == 200

        res = await client.get("/api/jobs/saved")
        print(f"[GET /api/jobs/saved] Status: {res.status_code}, Saved Count: {len(res.json())}")
        assert res.status_code == 200

        # 7. Settings Endpoints
        res = await client.get("/api/settings/profile")
        print(f"[GET /api/settings/profile] Status: {res.status_code}, Name: {res.json()['full_name']}")
        assert res.status_code == 200

        res = await client.put("/api/settings/profile", json={"full_name": "Alex Morgan", "email": "alex@example.com", "target_role": "Senior Engineer", "experience_level": "Senior", "location": "SF", "bio": "Bio"})
        print(f"[POST /api/settings/profile] Status: {res.status_code}")
        assert res.status_code == 200

        files = {"file": ("resume.pdf", b"%PDF-1.4 test resume content", "application/pdf")}
        res = await client.post("/api/settings/resume-upload", files=files)
        print(f"[POST /api/settings/resume-upload] Status: {res.status_code}, Filename: {res.json()['filename']}")
        assert res.status_code == 200

    print("=== ALL BACKEND API ENDPOINTS PASSED VERIFICATION! ===")

if __name__ == "__main__":
    asyncio.run(run_backend_endpoint_tests())

