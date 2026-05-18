"""Health Assistant Router — Medical report analysis, symptom check, medication info."""
from fastapi import APIRouter, UploadFile, File, Form
from pydantic import BaseModel
from app.services.ai_service import ask_ai
from app.services.file_service import extract_text_from_file

router = APIRouter()

HEALTH_DISCLAIMER = """
IMPORTANT: Always remind the user that this is AI-generated health information for educational purposes only, 
and they should consult a qualified medical professional for proper diagnosis and treatment.
"""

class SymptomRequest(BaseModel):
    symptoms: str
    age: str = ""
    gender: str = "male"
    language: str = "en"

class MedicationRequest(BaseModel):
    medication: str
    language: str = "en"

class HealthAdviceRequest(BaseModel):
    query: str
    language: str = "en"


@router.post("/analyze")
async def analyze_report(
    file: UploadFile = File(...),
    language: str = Form("en")
):
    content = await file.read()
    extracted_text = extract_text_from_file(content, file.filename)

    prompt = f"""
A patient has uploaded a medical report/document. Please analyze it thoroughly.

File: {file.filename}
Extracted Content:
{extracted_text[:4000]}

Please provide:

## Medical Report Summary
Brief overview of what this report contains.

## Key Findings
List the main findings, values, or observations from this report.

## What These Results Mean
Explain each significant finding in simple, plain language a patient can understand.

## Normal vs Abnormal Values
Identify any values that are outside normal ranges and what that might indicate.

## Recommended Next Steps
What should the patient discuss with their doctor? What questions should they ask?

## Lifestyle Recommendations
Any general health tips relevant to these findings.

---
⚠️ **Medical Disclaimer**: This analysis is for informational purposes only. 
Please consult a qualified healthcare professional for proper medical advice, diagnosis, and treatment.
"""
    analysis = ask_ai(
        system_prompt=f"You are a medical AI assistant that helps patients understand their medical reports in simple language. {HEALTH_DISCLAIMER}",
        user_prompt=prompt,
        language=language,
        max_tokens=3000,
    )
    return {"analysis": analysis, "filename": file.filename}


@router.post("/symptoms")
def symptom_check(req: SymptomRequest):
    prompt = f"""
Patient information:
- Symptoms: {req.symptoms}
- Age: {req.age or 'Not specified'}
- Gender: {req.gender}

Please provide:

## Symptom Analysis
Analyze these symptoms and what they might indicate.

## Possible Conditions
List 3-5 possible conditions that could cause these symptoms (from most to least likely).

## Urgency Level
🟢 Non-urgent / 🟡 See doctor soon / 🔴 Seek immediate care
Explain the urgency level clearly.

## Immediate Home Care
Safe home care steps while waiting to see a doctor.

## When to Go to Emergency
Clear signs that would require immediate emergency care.

## Questions to Ask Your Doctor
Prepare the patient with 5 key questions for their medical appointment.

---
⚠️ This is AI-powered information only. Please consult a licensed physician for proper diagnosis.
"""
    analysis = ask_ai(
        system_prompt=f"You are a knowledgeable health information assistant. {HEALTH_DISCLAIMER}",
        user_prompt=prompt,
        language=req.language,
        max_tokens=2500,
    )
    return {"analysis": analysis}


@router.post("/medication")
def medication_info(req: MedicationRequest):
    prompt = f"""
Provide comprehensive information about the medication: **{req.medication}**

## What It Is
Generic name, drug class, and what it's used for.

## How It Works
Simple explanation of its mechanism of action.

## Common Uses / Indications
List the medical conditions it treats.

## Standard Dosage
Typical dosage ranges (adult and pediatric if relevant).

## How to Take It
Instructions: with food/water, timing, missed dose guidance.

## Common Side Effects
Frequent side effects patients should know about.

## Serious Side Effects (Warning Signs)
Side effects that require immediate medical attention.

## Drug Interactions
Important medications/substances to avoid.

## Who Should Avoid It
Contraindications (pregnancy, conditions, allergies).

## Storage
How to properly store this medication.

---
⚠️ Always follow your doctor's prescription and pharmacist's instructions. Never self-medicate.
"""
    info = ask_ai(
        system_prompt=f"You are a clinical pharmacist providing clear medication information. {HEALTH_DISCLAIMER}",
        user_prompt=prompt,
        language=req.language,
        max_tokens=2500,
    )
    return {"info": info}


@router.post("/advice")
def health_advice(req: HealthAdviceRequest):
    prompt = f"""
Health question: {req.query}

Provide a thorough, accurate, and helpful answer. Include:
- Direct answer to the question
- Evidence-based information
- Practical actionable tips
- When to seek professional help

Be warm, clear, and genuinely helpful. Use simple language.
End with a brief reminder to consult a healthcare professional for personal medical decisions.
"""
    advice = ask_ai(
        system_prompt=f"You are a knowledgeable, warm health information assistant. {HEALTH_DISCLAIMER}",
        user_prompt=prompt,
        language=req.language,
        max_tokens=2000,
    )
    return {"advice": advice}
