"""
Core AI Service — Groq (primary) with OpenAI fallback.
All modules call this service to get AI responses.
"""
import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

# ─── Client Setup ──────────────────────────────────────────────────────────
_groq_client = None
_openai_client = None


def get_groq():
    global _groq_client
    if _groq_client is None:
        key = os.getenv("GROQ_API_KEY")
        if key:
            _groq_client = Groq(api_key=key)
    return _groq_client


# ─── Language helper ───────────────────────────────────────────────────────
LANG_INSTRUCTIONS = {
    "en": "Respond in clear, professional English.",
    "ur": "اردو میں جواب دیں — واضح اور آسان الفاظ میں۔",
    "ar": "أجب باللغة العربية الفصحى الواضحة.",
}


def lang_instruction(language: str) -> str:
    return LANG_INSTRUCTIONS.get(language, LANG_INSTRUCTIONS["en"])


# ─── Core AI call ──────────────────────────────────────────────────────────
def ask_ai(
    system_prompt: str,
    user_prompt: str,
    language: str = "en",
    temperature: float = 0.7,
    max_tokens: int = 3000,
) -> str:
    """
    Send a prompt to Groq (llama-3.3-70b-versatile).
    Falls back to a helpful error message if key missing.
    """
    client = get_groq()
    if not client:
        return (
            "⚠️ **API key not configured.**\n\n"
            "Please add `GROQ_API_KEY` to your `.env` file.\n"
            "Get a free key at https://console.groq.com"
        )

    full_system = f"{system_prompt}\n\n{lang_instruction(language)}"

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": full_system},
                {"role": "user",   "content": user_prompt},
            ],
            temperature=temperature,
            max_tokens=max_tokens,
        )
        return response.choices[0].message.content

    except Exception as e:
        return f"⚠️ AI Error: {str(e)}\n\nPlease check your API key and try again."


def ask_ai_conversation(
    system_prompt: str,
    messages: list,
    language: str = "en",
    temperature: float = 0.8,
    max_tokens: int = 2000,
) -> str:
    """For multi-turn conversations (chatbot)."""
    client = get_groq()
    if not client:
        return "⚠️ GROQ_API_KEY not configured. Please add it to your .env file."

    full_system = f"{system_prompt}\n\n{lang_instruction(language)}"

    try:
        all_messages = [{"role": "system", "content": full_system}] + messages
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=all_messages,
            temperature=temperature,
            max_tokens=max_tokens,
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"⚠️ Error: {str(e)}"
