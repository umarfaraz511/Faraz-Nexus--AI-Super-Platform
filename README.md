# 🧠 Faraz Nexus-AI Super Platform

## 🎥 Project Demo
https://github.com/user-attachments/assets/416c7236-6f9d-47cd-89b5-7618490d17da


<img width="959" height="437" alt="p1" src="https://github.com/user-attachments/assets/b64dd978-5eed-44d6-9458-a0dbae4baeec" />
<img width="925" height="403" alt="p2" src="https://github.com/user-attachments/assets/4efaf306-0667-40ba-afe6-8529c37dbf50" />
<img width="959" height="440" alt="p3" src="https://github.com/user-attachments/assets/239e539f-aad9-4404-b24a-26c2de040082" />
<img width="960" height="446" alt="p4" src="https://github.com/user-attachments/assets/8550adfa-013c-407a-8c24-52509613c583" />





> Your entire life, one AI platform. Free forever.

**Faraz Nexus** is a full-stack AI web platform with 8 intelligent modules covering every aspect of life — from studying and careers to health, legal rights, job search, portfolio building, and business intelligence. Built with React + FastAPI + Groq AI.

---

## ✨ Features

| Module | Description |
|---|---|
| 🎓 **Student Hub** | Study guides, career paths, quiz generator, topic explanations |
| 💼 **Career & CV** | ATS-ready CV builder, cover letters, job match analysis, professional emails |
| 🏥 **Health Assistant** | Medical report analysis (file upload), symptom checker, medication info |
| ⚖️ **Legal Advisor** | Laws & rights for 195+ countries, plain language explanations |
| 🔍 **Job Search** | Live job listings (Adzuna API) with deadlines + AI fallback |
| 🌐 **Portfolio Builder** | Personal brand builder with export functionality |
| 📈 **Business Intel** | Strategy, competitor analysis, marketing content, business plans |
| 🤖 **AI Chatbot** | Floating chatbot + full chat page in English, اردو & عربي |

---

## 🎨 Design System

- **Light & Dark theme** toggle (persists across sessions)
- **Fonts:** Sora (display) + Inter (body) + JetBrains Mono (code)
- **Colors:** Indigo primary + Cyan accent + Gold highlights
- **Animations:** Framer Motion page transitions, hover effects, floating elements
- **Languages:** English, اردو, عربي

---

## 🚀 Quick Start

### 1. Clone & Setup

```bash
# Frontend
cd frontend
npm install
cp .env.example .env

# Backend
cd ../backend
pip install -r requirements.txt
cp .env.example .env
```

### 2. Configure API Keys

Edit `backend/.env`:

```env
# Get FREE key at https://console.groq.com (no credit card needed)
GROQ_API_KEY=your_groq_key_here

# Optional: For live job search at https://developer.adzuna.com/
ADZUNA_APP_ID=your_app_id
ADZUNA_API_KEY=your_api_key
```

### 3. Run the Project

**Terminal 1 — Backend:**
```bash
cd backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

**Open:** http://localhost:3000

---

## 📁 Project Structure

```
faraz-nexus/
├── frontend/                    # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   └── common/
│   │   │       ├── Navbar.jsx   # Sticky nav with dropdown modules menu
│   │   │       ├── Footer.jsx   # Full footer with links
│   │   │       └── ChatBot.jsx  # Floating AI chatbot
│   │   ├── context/
│   │   │   └── ThemeContext.jsx # Light/dark theme provider
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Landing page with hero + all modules
│   │   │   ├── StudentHub.jsx   # 4 tools: study, career, quiz, explain
│   │   │   ├── CareerCV.jsx     # 4 tools: CV, cover letter, match, email
│   │   │   ├── HealthAssistant.jsx # 4 tools: upload, symptoms, meds, Q&A
│   │   │   ├── LegalAdvisor.jsx # Country + topic + custom question
│   │   │   ├── JobSearch.jsx    # Live search with filters
│   │   │   ├── PortfolioBuilder.jsx # 5-section personal builder
│   │   │   ├── BusinessIntel.jsx   # 4 tools: strategy, competitor, content, plan
│   │   │   └── ChatPage.jsx     # Full-page AI chat
│   │   └── services/
│   │       └── api.js           # All API calls to backend
│   └── package.json
│
└── backend/                     # FastAPI + Groq AI
    ├── main.py                  # App entry + CORS + router registration
    ├── requirements.txt
    ├── .env.example
    └── app/
        ├── services/
        │   ├── ai_service.py    # Groq API wrapper (ask_ai, ask_ai_conversation)
        │   └── file_service.py  # PDF/image text extraction
        └── routers/
            ├── chat.py          # POST /api/chat/send
            ├── student.py       # POST /api/student/{study-guide,career-path,quiz,explain}
            ├── career.py        # POST /api/career/{generate-cv,cover-letter,job-match,email}
            ├── health.py        # POST /api/health/{analyze,symptoms,medication,advice}
            ├── legal.py         # POST /api/legal/{search,rights,explain}
            ├── jobs.py          # POST /api/jobs/{search,apply-email}
            ├── portfolio.py     # POST /api/portfolio/{generate,export}
            └── business.py      # POST /api/business/{strategy,competitor,content,plan}
```

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/chat/send` | Multi-turn AI conversation |
| POST | `/api/student/study-guide` | Generate study guide |
| POST | `/api/student/career-path` | Career roadmap |
| POST | `/api/student/quiz` | Quiz generator |
| POST | `/api/student/explain` | Explain any topic |
| POST | `/api/career/generate-cv` | ATS-optimized CV |
| POST | `/api/career/cover-letter` | Tailored cover letter |
| POST | `/api/career/job-match` | CV vs job analysis |
| POST | `/api/career/email` | Professional email |
| POST | `/api/career/upload-cv` | Parse uploaded CV |
| POST | `/api/health/analyze` | Medical report analysis |
| POST | `/api/health/symptoms` | Symptom checker |
| POST | `/api/health/medication` | Drug information |
| POST | `/api/health/advice` | Health Q&A |
| POST | `/api/legal/search` | Country law search |
| POST | `/api/legal/rights` | Know your rights |
| POST | `/api/legal/explain` | Explain a law |
| POST | `/api/jobs/search` | Live job search |
| POST | `/api/jobs/apply-email` | Application email |
| POST | `/api/portfolio/generate` | Portfolio page |
| POST | `/api/portfolio/export` | PDF-ready export |
| POST | `/api/business/strategy` | Business strategy |
| POST | `/api/business/competitor` | Competitor analysis |
| POST | `/api/business/content` | Marketing content |
| POST | `/api/business/plan` | Full business plan |

**API Docs:** http://localhost:8000/api/docs

---

## 🛠️ Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS (custom design system)
- Framer Motion (animations)
- React Router v6
- Lucide React (icons)
- React Hot Toast (notifications)
- React Dropzone (file uploads)
- React Markdown (AI response rendering)

**Backend:**
- FastAPI (Python)
- Groq AI API (llama-3.3-70b-versatile)
- PyPDF2 (PDF parsing)
- Adzuna API (live job listings)
- Python-dotenv

---

## 🌍 Languages Supported

- 🇬🇧 **English** — default
- 🇵🇰 **اردو (Urdu)** — full support
- 🇸🇦 **عربي (Arabic)** — full support

Switch language in the navbar or per-module language selector.

---

## 📸 Built By

**FARAZE** — Bahawalpur, Pakistan  
Building AI tools that empower every human, free forever.

---

## 📄 License

MIT License — Free to use, modify, and distribute.
