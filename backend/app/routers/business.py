"""Business Intelligence Router — Strategy, competitor analysis, marketing, business plans."""
from fastapi import APIRouter
from pydantic import BaseModel
from app.services.ai_service import ask_ai

router = APIRouter()


class StrategyRequest(BaseModel):
    businessType: str
    size: str = "startup"
    market: str = ""
    goals: str = ""


class CompetitorRequest(BaseModel):
    company: str
    industry: str = ""


class ContentRequest(BaseModel):
    type: str
    topic: str
    tone: str = "professional"
    platform: str = "LinkedIn"


class BusinessPlanRequest(BaseModel):
    name: str = ""
    idea: str = ""
    audience: str = ""
    revenue: str = ""
    timeline: str = ""


@router.post("/strategy")
def get_strategy(req: StrategyRequest):
    prompt = f"""
Create a comprehensive AI-powered business strategy for:

Business Type: {req.businessType}
Company Size: {req.size}
Target Market: {req.market or 'To be defined'}
Goals & Challenges: {req.goals or 'General growth'}

Provide a complete strategic roadmap:

## Executive Summary
2-3 sentence summary of the recommended strategy.

## Market Analysis
Current market conditions, trends, and opportunities for this business type.

## SWOT Analysis
Strengths, Weaknesses, Opportunities, Threats — specific to this business.

## 90-Day Quick Win Strategy
Specific actions for the first 90 days that deliver measurable results.

## 12-Month Growth Plan
Month-by-month milestones and key activities.

## Revenue Growth Tactics
5 specific, actionable revenue growth strategies for this business.

## Digital Marketing Strategy
Platform-specific recommendations with content ideas and posting schedules.

## Key Performance Indicators (KPIs)
10 metrics to track progress. Include targets.

## Budget Allocation Guide
How to allocate marketing/growth budget (percentages by channel).

## Competitive Differentiation
3 ways to stand out from competitors in this market.

## Risk Mitigation
Top 3 risks and how to address them.

Be highly specific, practical, and actionable. No generic advice.
"""
    strategy = ask_ai(
        system_prompt="You are a senior business strategy consultant with 20+ years experience across startups and enterprises in emerging markets.",
        user_prompt=prompt,
        max_tokens=4000,
    )
    return {"strategy": strategy}


@router.post("/competitor")
def analyze_competitor(req: CompetitorRequest):
    prompt = f"""
Conduct a thorough competitor analysis for: {req.company}
Industry: {req.industry or 'General'}

## Company Overview
What {req.company} does, their size, founded year, and key markets.

## Business Model
How they make money. Revenue streams and pricing strategy.

## Target Audience
Who their customers are and what segments they serve.

## Products & Services
Key offerings, flagship products, and unique features.

## Marketing Strategy
Their marketing channels, content strategy, and brand positioning.

## Strengths
What {req.company} does exceptionally well.

## Weaknesses & Gaps
Areas where {req.company} is vulnerable or falling short.

## Market Position
Their market share estimate and positioning vs competitors.

## Tech Stack (if known)
Technologies they use (for tech companies).

## How to Compete Against Them
5 specific strategies to win market share from {req.company}.

## Lessons to Learn From Them
What can we learn and adapt from their success?

Be specific and data-driven. Use real publicly known information about this company.
"""
    analysis = ask_ai(
        system_prompt="You are a senior competitive intelligence analyst with deep knowledge of global and regional markets.",
        user_prompt=prompt,
        max_tokens=3500,
    )
    return {"analysis": analysis}


@router.post("/content")
def generate_content(req: ContentRequest):
    type_descriptions = {
        "social-post": "social media post",
        "email-campaign": "email marketing campaign",
        "product-description": "product/service description",
        "blog-intro": "blog post introduction",
        "ad-copy": "advertisement copy",
        "pitch": "investor/client pitch",
    }
    content_type = type_descriptions.get(req.type, req.type)

    prompt = f"""
Create high-converting {content_type} for:

Topic/Product: {req.topic}
Platform: {req.platform}
Tone: {req.tone}

Requirements for {req.platform}:
- Optimized for {req.platform}'s algorithm and audience
- Perfect length for the platform
- Strong hook/opening
- Clear value proposition
- Call-to-action
- Relevant hashtags (if social media)
- {req.tone.capitalize()} tone throughout

Create 2 versions (A/B variants) so they can test which performs better.
Label them clearly: Version A and Version B.

Make the content feel genuinely human — not AI-generated. 
It should feel authentic, specific, and compelling.
"""
    content = ask_ai(
        system_prompt="You are a world-class copywriter and digital marketing expert who creates content that converts.",
        user_prompt=prompt,
        max_tokens=2000,
    )
    return {"content": content}


@router.post("/plan")
def business_plan(req: BusinessPlanRequest):
    prompt = f"""
Write a comprehensive, investor-ready business plan for:

Business Name: {req.name or 'The Business'}
Business Idea: {req.idea}
Target Audience: {req.audience or 'To be defined'}
Revenue Model: {req.revenue or 'To be determined'}
Timeline: {req.timeline or '12 months'}

Create a complete business plan:

## Executive Summary
Compelling 1-page summary of the entire business.

## Problem Statement
The specific problem this business solves and why it matters.

## Solution
How this business solves the problem uniquely.

## Market Opportunity
TAM (Total Addressable Market), SAM, SOM estimates with reasoning.

## Business Model
Detailed revenue model, pricing strategy, and unit economics.

## Target Customer
Detailed customer persona with demographics, psychographics, and pain points.

## Competitive Landscape
Key competitors and how this business differentiates.

## Go-to-Market Strategy
Launch strategy, customer acquisition plan, and growth tactics.

## Financial Projections (12 months)
Revenue projections, key costs, break-even estimate.

## Team Requirements
Key roles needed to execute this plan.

## Milestones & Timeline
Specific milestones for {req.timeline or '12 months'}.

## Risks & Mitigation
Top risks and how they'll be addressed.

## Funding Requirements (if applicable)
What investment is needed and how it will be used.

Make this feel like a real, professional business plan an investor would take seriously.
"""
    plan = ask_ai(
        system_prompt="You are a seasoned entrepreneur and business plan writer who has helped launch 100+ successful businesses.",
        user_prompt=prompt,
        max_tokens=4000,
    )
    return {"plan": plan}
