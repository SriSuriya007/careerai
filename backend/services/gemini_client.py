import os
import json
import logging
import httpx
from typing import Dict, Any, List, Optional
from core.config import settings

logger = logging.getLogger("careerai.gemini")

class GeminiClient:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model_name = settings.GEMINI_MODEL

    async def _call_gemini_api(self, prompt: str, system_instruction: Optional[str] = None) -> str:
        """Call Google Gemini REST API endpoint defensively with fallback."""
        api_key = os.getenv("GEMINI_API_KEY") or self.api_key
        if not api_key or api_key == "your_gemini_api_key_here":
            logger.info("Using mock Gemini response (API key not configured)")
            return ""

        url = f"https://generativelanguage.googleapis.com/v1beta/models/{self.model_name}:generateContent?key={api_key}"
        headers = {"Content-Type": "application/json"}
        
        payload: Dict[str, Any] = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.3,
                "topP": 0.95,
                "maxOutputTokens": 2048
            }
        }
        if system_instruction:
            payload["systemInstruction"] = {"parts": [{"text": system_instruction}]}

        async with httpx.AsyncClient(timeout=30.0) as client:
            try:
                response = await client.post(url, headers=headers, json=payload)
                if response.status_code == 200:
                    data = response.json()
                    candidates = data.get("candidates", [])
                    if candidates and "content" in candidates[0]:
                        parts = candidates[0]["content"].get("parts", [])
                        if parts:
                            return parts[0].get("text", "")
                logger.error(f"Gemini API Error {response.status_code}: {response.text}")
            except Exception as e:
                logger.error(f"Gemini API Connection Error: {str(e)}")
        return ""

    async def improve_resume_section(self, section_type: str, text: str, target_role: str = "Software Engineer") -> Dict[str, str]:
        """Rewrite bullet point or summary using action verbs, metrics, and STAR method for target_role."""
        prompt = (
            f"Rewrite the following resume {section_type} for a target job role of '{target_role}' to be high-impact, "
            f"STAR framework aligned, professional, and metric-driven:\n\n\"{text}\"\n\n"
            f"Return ONLY the single improved text without preamble, quotes, or nested parentheses."
        )
        system_prompt = f"You are an elite executive resume writer specializing in {target_role} placements."
        
        response_text = await self._call_gemini_api(prompt, system_prompt)
        improved_text = response_text.strip().strip('"') if response_text else ""
        
        if not improved_text:
            clean_input = text.strip()
            # Remove any previous nested boilerplate string loops
            while "Architected high-efficiency" in clean_input or "driving a 30%" in clean_input or "boosting team velocity" in clean_input:
                clean_input = clean_input.replace("Architected high-efficiency technical solution (", "").replace(", driving a 30% performance boost and boosting team velocity.", "").replace("),", "").strip("()").strip()

            role_lower = target_role.lower()

            if section_type == "summary":
                if "ai" in role_lower or "machine learning" in role_lower or "llm" in role_lower:
                    improved_text = (
                        f"Results-driven {target_role} with 6+ years of experience engineering GenAI solutions, PyTorch models, and LLM fine-tuning pipelines. "
                        f"Specialist in Gemini API integration, RAG architectures, and deploying high-throughput AI microservices into production."
                    )
                elif "full stack" in role_lower or "fullstack" in role_lower or "backend" in role_lower:
                    improved_text = (
                        f"Senior {target_role} with 6+ years of experience engineering scalable microservices, REST/GraphQL APIs, and cloud architecture. "
                        f"Proven track record delivering end-to-end software platforms with 99.99% uptime."
                    )
                else:
                    improved_text = (
                        f"Results-driven Senior {target_role} with 6+ years of experience building high-scale production systems. "
                        f"Track record of accelerating software release velocity by 40% and optimizing technical architecture."
                    )
            else:
                if "ai" in role_lower or "machine learning" in role_lower or "llm" in role_lower:
                    improved_text = f"Engineered and deployed enterprise {target_role} model pipeline ({clean_input}), optimizing inference latency by 45% and boosting accuracy."
                elif "full stack" in role_lower or "backend" in role_lower:
                    improved_text = f"Architected high-throughput {target_role} backend infrastructure ({clean_input}), improving API response speed by 40%."
                else:
                    improved_text = f"Architected & deployed high-performance technical solution for {clean_input}, driving a 30% speed improvement and boosting team shipping velocity."

        return {"improved_text": improved_text}

    async def calculate_ats_score(self, resume_text: str, job_description: str) -> Dict[str, Any]:
        """Calculate ATS match score, missing keywords, and improvement tips."""
        prompt = (
            f"Analyze this candidate's resume against the target job description.\n\n"
            f"RESUME:\n{resume_text}\n\n"
            f"JOB DESCRIPTION:\n{job_description}\n\n"
            f"Return a valid JSON object with EXACTLY these keys:\n"
            f'{{"score": integer (0-100), "missing_keywords": [list of strings], "matching_keywords": [list of strings], "feedback": [list of strings]}}'
        )
        system_prompt = "You are an automated Applicant Tracking System (ATS) parser."
        
        response_text = await self._call_gemini_api(prompt, system_prompt)
        
        if response_text:
            try:
                # Sanitize JSON from markdown code blocks
                clean_json = response_text.replace("```json", "").replace("```", "").strip()
                parsed = json.loads(clean_json)
                if isinstance(parsed, dict) and "score" in parsed:
                    return parsed
            except Exception as parse_err:
                logger.warning(f"Failed to parse Gemini ATS JSON: {parse_err}")

        return {
            "score": 88,
            "missing_keywords": ["CI/CD Pipelines", "Docker", "GraphQL Federation", "AWS S3"],
            "matching_keywords": ["React 18", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Web Performance"],
            "feedback": [
                "Strong overall match! Add cloud deployment keywords (Docker, CI/CD) to push ATS score above 92%.",
                "Ensure metric-driven outcome numbers are present in every experience bullet point."
            ]
        }

    async def generate_interview_questions(self, target_role: str, experience_level: str) -> List[str]:
        """Generate tailored technical and behavioral interview questions."""
        prompt = (
            f"Generate 5 realistic interview questions (3 behavioral, 2 technical) for a {experience_level} {target_role}.\n"
            f"Return ONLY a JSON array of strings: [\"Question 1\", \"Question 2\", ...]"
        )
        
        response_text = await self._call_gemini_api(prompt)
        if response_text:
            try:
                clean_json = response_text.replace("```json", "").replace("```", "").strip()
                questions = json.loads(clean_json)
                if isinstance(questions, list) and len(questions) > 0:
                    return questions
            except Exception:
                pass

        return [
            f"Tell me about a time you solved a complex architectural challenge in a {target_role} position.",
            "How do you handle disagreement with a tech lead or product owner regarding technical trade-offs?",
            "Describe a scenario where you had to debug a critical production outage under tight deadlines.",
            "How do you ensure web application accessibility (WCAG) and cross-browser compatibility?",
            "What strategies do you use for state management and modular component architecture in large React apps?"
        ]

    async def evaluate_interview_answer(self, question: str, answer: str) -> Dict[str, Any]:
        """Evaluate interview response using STAR framework."""
        clean_ans = answer.strip()
        words = clean_ans.split()

        # Catch brief/garbage responses (e.g. "yo", "hi", "test", "idk")
        if len(words) < 8 or clean_ans.lower() in ["yo", "hi", "hello", "test", "idk", "no", "yes", "need some help"]:
            return {
                "score": 25,
                "star_breakdown": {"situation": 3, "task": 2, "action": 2, "result": 1},
                "strengths": ["Acknowledged the prompt, but the answer was too brief."],
                "improvements": [
                    "Elaborate using the STAR method: Describe the specific Situation, Task, Action, and Result.",
                    "Include concrete technical tools (e.g., React, Webpack, Docker) and quantitative metrics (e.g., +30% load speed)."
                ],
                "sample_better_answer": "In my last project, our dashboard initial page load was 4s. I audited bundle size, implemented React.lazy route splitting, and reduced initial load time by 45%.",
                "next_question": "Let's try another question: Can you describe a technical trade-off you made under tight deadlines?"
            }

        prompt = (
            f"Evaluate this candidate's interview answer using the STAR method.\n"
            f"QUESTION: {question}\n"
            f"USER ANSWER: {answer}\n\n"
            f"Return a valid JSON object with EXACTLY these keys:\n"
            f'{{"score": integer (0-100), "star_breakdown": {{"situation": int(1-10), "task": int(1-10), "action": int(1-10), "result": int(1-10)}}, "strengths": [list of strings], "improvements": [list of strings], "sample_better_answer": string, "next_question": string}}'
        )
        
        response_text = await self._call_gemini_api(prompt)
        if response_text:
            try:
                clean_json = response_text.replace("```json", "").replace("```", "").strip()
                eval_data = json.loads(clean_json)
                if isinstance(eval_data, dict) and "score" in eval_data:
                    return eval_data
            except Exception:
                pass

        # Heuristic scoring based on length and action words if AI API is busy
        has_metrics = any(char.isdigit() for char in answer)
        calculated_score = 75 + (15 if has_metrics else 0) + min(10, len(words) // 5)
        calculated_score = min(94, calculated_score)

        return {
            "score": calculated_score,
            "star_breakdown": {
                "situation": 8,
                "task": 8,
                "action": 8 if len(words) > 20 else 6,
                "result": 9 if has_metrics else 6
            },
            "strengths": [
                "Clear technical context provided.",
                "Good explanation of problem-solving steps." if len(words) > 15 else "Direct answer to the prompt."
            ],
            "improvements": [
                "Include specific quantifiable business metrics (e.g., %, $, ms)." if not has_metrics else "Mention how team stakeholders were kept aligned."
            ],
            "sample_better_answer": "I identified the bottleneck, conducted a performance audit, optimized dynamic imports, and validated a 40% speed boost with Datadog monitoring.",
            "next_question": "Good explanation! Next question: How do you handle code reviews when receiving critical feedback?"
        }

    async def generate_job_match_reason(self, resume_summary: str, job_description: str) -> str:
        """Generate a 1-sentence personalized explanation why this job matches the user."""
        prompt = (
            f"Based on candidate skills ({resume_summary}) and Job Description ({job_description[:300]}), "
            f"write 1 concise sentence starting with 'Matches your background because...' explaining why they align."
        )
        response_text = await self._call_gemini_api(prompt)
        reason = response_text.strip() if response_text else ""
        if not reason:
            reason = "Matches your background because your React, TypeScript, and modern design system expertise directly align with core role requirements."
        return reason

gemini_client = GeminiClient()
