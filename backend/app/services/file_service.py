"""
File Service — extracts text from PDF, images, and text files.
Used by Health (medical reports) and Career (CV upload).
"""
import os
import io
from pathlib import Path


def extract_text_from_file(file_bytes: bytes, filename: str) -> str:
    """
    Extract readable text from uploaded file.
    Supports: PDF, TXT, and images (with basic OCR attempt).
    """
    ext = Path(filename).suffix.lower()

    # ── Plain text ────────────────────────────────────────────
    if ext in [".txt", ".md"]:
        return file_bytes.decode("utf-8", errors="ignore")

    # ── PDF ───────────────────────────────────────────────────
    if ext == ".pdf":
        return _extract_pdf(file_bytes)

    # ── Images (JPG, PNG) — describe for AI ──────────────────
    if ext in [".jpg", ".jpeg", ".png", ".webp"]:
        return _extract_image_text(file_bytes, filename)

    return f"File received: {filename}. Text extraction not supported for this format. The AI will analyze based on filename and context."


def _extract_pdf(file_bytes: bytes) -> str:
    """Extract text from PDF using PyPDF2."""
    try:
        import PyPDF2

        reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
        text_parts = []
        for page in reader.pages:
            text = page.extract_text()
            if text:
                text_parts.append(text.strip())

        extracted = "\n\n".join(text_parts)
        if not extracted.strip():
            return "PDF received but no readable text could be extracted (may be a scanned image PDF). Analyzing based on structure."
        return extracted

    except Exception as e:
        return f"PDF parsing error: {str(e)}. File was received and will be analyzed contextually."


def _extract_image_text(file_bytes: bytes, filename: str) -> str:
    """
    For images: attempt pytesseract OCR if available,
    otherwise return a description for the AI.
    """
    try:
        import pytesseract
        from PIL import Image

        image = Image.open(io.BytesIO(file_bytes))
        text = pytesseract.image_to_string(image)
        if text.strip():
            return f"OCR extracted text from image:\n\n{text}"
    except Exception:
        pass

    # Fallback: describe for AI analysis
    return (
        f"Medical image/report uploaded: {filename}\n"
        "Please analyze this medical document and provide insights based on typical "
        "findings. The image has been uploaded and should be analyzed as a medical report."
    )


def save_upload(file_bytes: bytes, filename: str) -> str:
    """Save uploaded file to uploads/ folder and return path."""
    upload_dir = Path("uploads")
    upload_dir.mkdir(exist_ok=True)

    safe_name = "".join(c for c in filename if c.isalnum() or c in "._-")
    save_path = upload_dir / safe_name

    with open(save_path, "wb") as f:
        f.write(file_bytes)

    return str(save_path)
