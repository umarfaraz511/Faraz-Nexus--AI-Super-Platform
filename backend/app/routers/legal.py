"""Legal Advisor Router — Laws, rights, and constitutions for 195+ countries."""
from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import ask_ai

router = APIRouter()

LEGAL_DISCLAIMER = """
IMPORTANT: Always remind the user at the end that this is general legal information only,
not legal advice, and they should consult a licensed attorney for their specific situation.
"""


class LegalSearchRequest(BaseModel):
    country: str
    topic: str
    language: str = "en"


class RightsRequest(BaseModel):
    country: str
    context: str
    language: str = "en"


class ExplainLawRequest(BaseModel):
    law: str
    language: str = "en"


@router.post("/search")
def search_laws(req: LegalSearchRequest):
    prompt = f"""
Provide comprehensive legal information about:
- Country: {req.country}
- Legal Topic: {req.topic}

Structure your response:

## Overview
Brief introduction to this legal area in {req.country}.

## Relevant Laws & Legislation
Specific laws, acts, codes, or constitutional articles that apply.
Include the actual law names and sections where possible.

## Key Legal Rights & Obligations
What rights do citizens/workers/residents have under this law?
What are their obligations?

## Legal Procedures
How does the legal process work for this topic? (filing complaints, court procedures, etc.)

## Penalties & Consequences
What are the penalties for violations?

## Recent Developments
Any recent changes or amendments to these laws.

## Practical Tips
Actionable advice for someone dealing with this legal matter.

## Getting Legal Help
How to find legal aid or lawyers in {req.country}.

---
⚠️ **Legal Disclaimer**: This is general legal information, not legal advice. 
Consult a licensed attorney in {req.country} for advice specific to your situation.
"""
    laws = ask_ai(
        system_prompt=f"You are a knowledgeable legal information specialist with expertise in laws across all countries. {LEGAL_DISCLAIMER}",
        user_prompt=prompt,
        language=req.language,
        max_tokens=3000,
    )
    return {"laws": laws}


@router.post("/rights")
def get_rights(req: RightsRequest):
    prompt = f"""
A person in {req.country} needs to understand their legal rights in this situation:
{req.context}

Explain:
1. Their specific legal rights in this situation under {req.country}'s laws
2. What protections the law provides them
3. What actions they can legally take
4. What to do immediately
5. Important deadlines or time limits
6. Organizations or authorities that can help
7. What documents/evidence to gather

Be clear, practical, and empowering. Help them understand their position.
"""
    rights = ask_ai(
        system_prompt=f"You are a legal rights specialist who explains people's rights clearly and practically. {LEGAL_DISCLAIMER}",
        user_prompt=prompt,
        language=req.language,
        max_tokens=2500,
    )
    return {"rights": rights}


@router.post("/explain")
def explain_law(req: ExplainLawRequest):
    prompt = f"""
Please explain the following law/legal concept in plain, simple language that any person can understand:

Law/Concept: {req.law}

Include:
1. What this law/concept means in simple terms
2. Who it applies to
3. Real-world example of how it works
4. Why this law exists (its purpose)
5. Common misconceptions about it
6. Key things everyone should know
"""
    explanation = ask_ai(
        system_prompt=f"You are a legal educator who explains complex laws in simple, everyday language. {LEGAL_DISCLAIMER}",
        user_prompt=prompt,
        language=req.language,
        max_tokens=2000,
    )
    return {"explanation": explanation}
