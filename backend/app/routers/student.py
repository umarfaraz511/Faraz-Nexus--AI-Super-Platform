"""Student Hub Router — Study guides, career paths, quizzes, explanations."""
from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import ask_ai

router = APIRouter()


class StudyGuideReq(BaseModel):
    subject: str
    topic: str
    level: str = "beginner"


class CareerPathReq(BaseModel):
    interests: str
    grades: str = ""
    stream: str = "science"


class QuizReq(BaseModel):
    subject: str
    topic: str = ""
    count: int = 5


class ExplainReq(BaseModel):
    topic: str
    language: str = "en"


@router.post("/study-guide")
def study_guide(req: StudyGuideReq):
    prompt = f"""
Create a comprehensive study guide for:
- Subject: {req.subject}
- Topic: {req.topic}
- Student level: {req.level}

Include:
1. Key concepts & definitions
2. Step-by-step explanation
3. Important formulas/rules (if applicable)
4. Real-world examples
5. Common mistakes to avoid
6. Quick revision summary (bullet points)
7. 3 practice questions with answers

Make it engaging, clear, and suitable for a {req.level} level student.
"""
    guide = ask_ai(
        system_prompt="You are an expert educator and tutor who creates engaging, clear study materials.",
        user_prompt=prompt,
        max_tokens=3000,
    )
    return {"guide": guide}


@router.post("/career-path")
def career_path(req: CareerPathReq):
    prompt = f"""
Create a detailed career roadmap for a student with:
- Interests & strengths: {req.interests}
- Current grades/CGPA: {req.grades or 'Not specified'}
- Academic stream: {req.stream}

Provide:
1. Top 3 recommended career paths based on their profile
2. For each career: required degrees, skills, salary range (PKR & USD), growth outlook
3. Step-by-step action plan for the next 12 months
4. Online resources and certifications to pursue
5. Pakistani job market insights + international opportunities
6. Motivational closing advice

Be specific, realistic, and encouraging.
"""
    roadmap = ask_ai(
        system_prompt="You are a career counselor specializing in Pakistani students and global job markets.",
        user_prompt=prompt,
        max_tokens=3000,
    )
    return {"roadmap": roadmap}


@router.post("/quiz")
def generate_quiz(req: QuizReq):
    prompt = f"""
Generate {req.count} multiple-choice quiz questions for:
- Subject: {req.subject}
- Topic: {req.topic or 'General ' + req.subject}

For each question provide:
- The question
- 4 options (A, B, C, D)
- Correct answer
- Brief explanation of why it's correct

Format clearly with question numbers. Make questions progressively harder.
"""
    quiz = ask_ai(
        system_prompt="You are an expert educator who creates clear, educational quiz questions.",
        user_prompt=prompt,
        max_tokens=2500,
    )
    return {"quiz": quiz}


@router.post("/explain")
def explain_topic(req: ExplainReq):
    prompt = f"""
Explain the following topic in a clear, simple way:

Topic: {req.topic}

Structure your explanation:
1. Simple one-sentence summary (what it is)
2. Detailed explanation using simple language
3. A real-world analogy or example
4. Key takeaways (3-5 bullet points)
5. Why this topic matters

Use everyday language. Avoid unnecessary jargon.
"""
    explanation = ask_ai(
        system_prompt="You are an expert at explaining complex topics simply, like Richard Feynman.",
        user_prompt=prompt,
        language=req.language,
        max_tokens=2000,
    )
    return {"explanation": explanation}
