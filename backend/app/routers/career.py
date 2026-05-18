"""Career & CV Router — CV builder, cover letters, job match, email."""
from fastapi import APIRouter, UploadFile, File
from pydantic import BaseModel
from app.services.ai_service import ask_ai
from app.services.file_service import extract_text_from_file

router = APIRouter()


class CVRequest(BaseModel):
    name: str
    email: str
    phone: str = ""
    location: str = ""
    summary: str = ""
    experience: str = ""
    education: str = ""
    skills: str = ""
    linkedin: str = ""
    github: str = ""


class CoverLetterRequest(BaseModel):
    cvData: str
    jobDesc: str
    company: str = ""


class JobMatchRequest(BaseModel):
    cvText: str
    jobDesc: str
    linkedin: str = ""
    github: str = ""


class EmailRequest(BaseModel):
    purpose: str
    context: str = ""
    tone: str = "professional"


@router.post("/generate-cv")
def generate_cv(req: CVRequest):
    prompt = f"""
Create a modern, ATS-optimized CV for:

Name: {req.name}
Email: {req.email}
Phone: {req.phone}
Location: {req.location}
LinkedIn: {req.linkedin}
GitHub: {req.github}

Professional Summary:
{req.summary}

Work Experience:
{req.experience}

Education:
{req.education}

Skills:
{req.skills}

Requirements:
- Use a clean, professional markdown format
- Strong action verbs for experience bullets
- Quantify achievements where possible (add examples if user didn't)
- Include a powerful professional summary
- ATS-friendly keywords
- Sections: Contact | Summary | Experience | Education | Skills | Links
- Keep it to 1-2 pages worth of content
"""
    cv = ask_ai(
        system_prompt="You are an expert CV writer and career coach who creates ATS-optimized, compelling resumes that land interviews.",
        user_prompt=prompt,
        max_tokens=3000,
    )
    return {"cv": cv}


@router.post("/cover-letter")
def cover_letter(req: CoverLetterRequest):
    prompt = f"""
Write a compelling, tailored cover letter.

Candidate background:
{req.cvData}

Job Description:
{req.jobDesc}

Company: {req.company or 'the company'}

Requirements:
- Strong opening hook (not "I am writing to apply...")
- Connect candidate's specific experience to job requirements
- Show genuine interest in the company/role
- Highlight 2-3 key achievements relevant to this job
- Professional, confident tone without being arrogant
- Closing with clear next step (interview request)
- 3-4 paragraphs, 250-350 words
- Include: Subject line, Date, Greeting, Body, Sign-off
"""
    letter = ask_ai(
        system_prompt="You are an expert career coach who writes cover letters that actually get interviews.",
        user_prompt=prompt,
        max_tokens=2000,
    )
    return {"cover_letter": letter}


@router.post("/job-match")
def job_match(req: JobMatchRequest):
    prompt = f"""
Perform a detailed job match analysis and optimization.

CANDIDATE CV:
{req.cvText}

JOB DESCRIPTION:
{req.jobDesc}

LinkedIn: {req.linkedin or 'Not provided'}
GitHub: {req.github or 'Not provided'}

Please provide:

## 1. Match Score
Estimate a match percentage (0-100%) with brief explanation.

## 2. Strengths (What Matches Well)
List the candidate's qualifications that align with the job.

## 3. Skill Gaps (What's Missing)
Identify missing skills or experience the job requires.

## 4. Optimized CV Summary
Rewrite the candidate's professional summary specifically tailored for this role.

## 5. Optimized Experience Bullets
Suggest 3-5 rewritten experience bullet points using keywords from the job description.

## 6. Key Skills to Add
List specific skills/technologies to add to the CV.

## 7. Interview Preparation
3 likely interview questions and how to answer them based on this role.

Be specific, actionable, and use keywords from the actual job description.
"""
    analysis = ask_ai(
        system_prompt="You are an expert recruiter and career coach who specializes in ATS optimization and interview preparation.",
        user_prompt=prompt,
        max_tokens=3500,
    )
    return {"analysis": analysis}


@router.post("/email")
def generate_email(req: EmailRequest):
    prompt = f"""
Write a professional email:

Purpose: {req.purpose}
Context: {req.context or 'Not specified'}
Tone: {req.tone}

Requirements:
- Compelling subject line
- Clear, purposeful opening
- Well-structured body with main points
- Strong call-to-action closing
- Appropriate sign-off
- Tone must be exactly: {req.tone}
- Natural, human writing — not robotic or AI-sounding
- 150-250 words for most emails

Format: 
Subject: [subject line]
---
[email body]
"""
    email = ask_ai(
        system_prompt="You are an expert business communication specialist who writes emails that get responses.",
        user_prompt=prompt,
        max_tokens=1500,
    )
    return {"email": email}


@router.post("/upload-cv")
async def upload_cv(file: UploadFile = File(...)):
    content = await file.read()
    text = extract_text_from_file(content, file.filename)

    # Summarize and structure the extracted CV
    if text and len(text) > 100:
        summary = ask_ai(
            system_prompt="You are a CV analyst. Extract and structure the key information from this CV clearly.",
            user_prompt=f"Please extract and organize the following CV content:\n\n{text[:3000]}",
            max_tokens=2000,
        )
        return {"text": text[:3000], "structured": summary, "filename": file.filename}

    return {"text": text, "structured": "", "filename": file.filename}
