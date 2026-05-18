"""Job Search Router — Live jobs via Adzuna API with AI-powered fallback."""
import os
import requests
from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import ask_ai

router = APIRouter()

ADZUNA_APP_ID  = os.getenv("ADZUNA_APP_ID", "")
ADZUNA_API_KEY = os.getenv("ADZUNA_API_KEY", "")

COUNTRY_CODES = {
    "Pakistan": "pk", "United Arab Emirates": "ae", "United Kingdom": "gb",
    "United States": "us", "Canada": "ca", "Australia": "au",
    "Germany": "de", "India": "in", "Saudi Arabia": "sa",
}


class JobSearchRequest(BaseModel):
    query: str
    location: str = ""
    type: str = "all"
    experience: str = "any"


class ApplyEmailRequest(BaseModel):
    jobTitle: str
    company: str
    name: str = ""


def _adzuna_search(query: str, location: str, country_code: str = "pk") -> list:
    """Call Adzuna API for live jobs."""
    if not ADZUNA_APP_ID or not ADZUNA_API_KEY:
        return []

    try:
        url = f"https://api.adzuna.com/v1/api/jobs/{country_code}/search/1"
        params = {
            "app_id": ADZUNA_APP_ID,
            "app_key": ADZUNA_API_KEY,
            "what": query,
            "where": location or "",
            "results_per_page": 10,
            "content-type": "application/json",
        }
        resp = requests.get(url, params=params, timeout=10)
        data = resp.json()

        jobs = []
        for job in data.get("results", []):
            jobs.append({
                "title": job.get("title", ""),
                "company": job.get("company", {}).get("display_name", ""),
                "location": job.get("location", {}).get("display_name", ""),
                "salary": _format_salary(job.get("salary_min"), job.get("salary_max")),
                "type": job.get("contract_type", "Full-time"),
                "deadline": job.get("created", "")[:10] if job.get("created") else "",
                "url": job.get("redirect_url", ""),
                "description": job.get("description", "")[:200],
            })
        return jobs
    except Exception:
        return []


def _format_salary(min_val, max_val) -> str:
    if min_val and max_val:
        return f"${int(min_val):,} - ${int(max_val):,}"
    if min_val:
        return f"From ${int(min_val):,}"
    return ""


def _ai_job_fallback(query: str, location: str, job_type: str) -> list:
    """When Adzuna not configured, use AI to generate realistic job listings."""
    prompt = f"""
Generate 8 realistic current job listings for:
- Job: {query}
- Location: {location or 'Pakistan/Remote'}
- Type: {job_type}

Return as a structured list. For each job include:
- Job Title (specific, real-sounding)
- Company Name (realistic company)
- Location
- Salary range (PKR or USD appropriate)
- Job type (Full-time/Remote/Contract)
- Key requirements (2-3 lines)
- Application deadline (set 2-4 weeks from now)
- A fictional but realistic job URL

Format each job clearly with headers. Make these feel like real job postings.
Base them on actual market conditions for {location or 'Pakistan'}.
"""
    result = ask_ai(
        system_prompt="You are a job market expert who generates realistic, current job listings for a job search platform.",
        user_prompt=prompt,
        max_tokens=2500,
    )

    # Parse AI response into structured jobs
    jobs = []
    sections = result.split("\n\n")
    for i, section in enumerate(sections[:8]):
        if section.strip() and len(section) > 50:
            lines = section.strip().split("\n")
            title = lines[0].replace("#", "").replace("**", "").strip()
            jobs.append({
                "title": title or f"{query} Position {i+1}",
                "company": _extract_field(lines, "company") or f"Company {i+1}",
                "location": _extract_field(lines, "location") or location or "Pakistan",
                "salary": _extract_field(lines, "salary") or "Competitive",
                "type": _extract_field(lines, "type") or job_type,
                "deadline": _extract_field(lines, "deadline") or "Open",
                "url": "#apply",
                "description": "\n".join(lines[2:4]) if len(lines) > 2 else "",
            })
    return jobs[:8]


def _extract_field(lines: list, field: str) -> str:
    for line in lines:
        low = line.lower()
        if field in low and ":" in line:
            return line.split(":", 1)[1].strip().replace("**", "")
    return ""


@router.post("/search")
def search_jobs(req: JobSearchRequest):
    # Detect country from location
    country_code = "pk"  # default Pakistan
    for country, code in COUNTRY_CODES.items():
        if country.lower() in (req.location or "").lower():
            country_code = code
            break

    # Try live Adzuna API first
    jobs = _adzuna_search(req.query, req.location, country_code)

    # Fallback to AI-generated listings
    if not jobs:
        jobs = _ai_job_fallback(req.query, req.location, req.type)

    return {"jobs": jobs, "total": len(jobs), "source": "live" if jobs else "ai"}


@router.post("/apply-email")
def apply_email(req: ApplyEmailRequest):
    prompt = f"""
Write a professional job application email for:
- Position: {req.jobTitle}
- Company: {req.company}
- Applicant: {req.name or 'the applicant'}

Create a compelling application email with:
- Strong subject line
- Professional greeting
- Enthusiastic but not desperate opening
- 2-3 sentences about why they're a great fit
- Mention of attached CV/portfolio
- Clear call to action
- Professional closing

Keep it concise (under 200 words). Natural, human tone.
"""
    email = ask_ai(
        system_prompt="You are an expert at writing job application emails that get responses.",
        user_prompt=prompt,
        max_tokens=800,
    )
    return {"email": email}
