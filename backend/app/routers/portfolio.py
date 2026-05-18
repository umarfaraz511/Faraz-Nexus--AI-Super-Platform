"""Portfolio Builder Router — Generate personal portfolio pages."""
from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import ask_ai

router = APIRouter()


class PortfolioRequest(BaseModel):
    name: str = ""
    title: str = ""
    email: str = ""
    phone: str = ""
    location: str = ""
    linkedin: str = ""
    github: str = ""
    website: str = ""
    bio: str = ""
    skills: str = ""
    experience: str = ""
    education: str = ""
    projects: str = ""
    achievements: str = ""


@router.post("/generate")
def generate_portfolio(req: PortfolioRequest):
    prompt = f"""
Create a stunning, professional personal portfolio page content for:

**Personal Details:**
- Name: {req.name}
- Professional Title: {req.title}
- Email: {req.email}
- Phone: {req.phone}
- Location: {req.location}
- LinkedIn: {req.linkedin}
- GitHub: {req.github}
- Website: {req.website}

**Bio/About:**
{req.bio}

**Technical Skills:**
{req.skills}

**Work Experience:**
{req.experience}

**Education:**
{req.education}

**Projects:**
{req.projects}

**Achievements & Certifications:**
{req.achievements}

Generate a complete, compelling portfolio with these sections:

# {req.name or "Portfolio"} — {req.title or "Professional"}

## 🎯 Professional Summary
Write a powerful 3-4 sentence professional summary that highlights their unique value proposition. Make it compelling and personal.

## 💼 Experience
Format each role with impact-focused bullet points. Quantify achievements where possible.

## 🚀 Key Projects
Highlight 3-5 most impressive projects with what problem they solved and what technologies were used.

## 🛠️ Technical Skills
Organize into categories (Languages, Frameworks, Tools, etc.) with visual-friendly formatting.

## 🎓 Education
Clean education section.

## 🏆 Achievements
Notable certifications, awards, or recognitions.

## 📬 Contact
Format contact info cleanly.

---
Make the language powerful, professional, and truly personal. This should feel handcrafted, not generic.
Enhance their bio to be more impactful while keeping their authentic voice.
"""
    portfolio = ask_ai(
        system_prompt="You are a world-class personal branding expert and portfolio writer who creates compelling professional narratives.",
        user_prompt=prompt,
        max_tokens=3500,
    )
    return {"portfolio": portfolio}


@router.post("/export")
def export_portfolio(req: PortfolioRequest):
    """Generate a text version suitable for PDF export."""
    prompt = f"""
Create a clean, print-ready professional portfolio document for {req.name}.
Format it cleanly for PDF export with all their information organized professionally.
Use the same information provided and make it polished and comprehensive.

Personal: {req.name} | {req.title} | {req.email} | {req.location}
Bio: {req.bio}
Skills: {req.skills}
Experience: {req.experience}
Education: {req.education}
Projects: {req.projects}
"""
    content = ask_ai(
        system_prompt="You create clean, professional portfolio documents ready for PDF export.",
        user_prompt=prompt,
        max_tokens=3000,
    )
    return {"content": content, "name": req.name}
