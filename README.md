# Ujjwal Pradip Patil — Python Developer | Generative AI | LLM Applications (`ujjwal.ai`)

> **PYTHON DEVELOPER | GENERATIVE AI | LLM APPLICATIONS**
>
> Computer Engineering Graduate (2022–2026) | Pune, Maharashtra, India
>
> **Live Portfolio:** [https://ujjwal-ai-portfolio.vercel.app/](https://ujjwal-ai-portfolio.vercel.app/)
>
> **Contact & Profiles:** [LinkedIn](https://www.linkedin.com/in/ujjwalpatil-ai) • [GitHub](https://github.com/UjjwalPatil01) • [Hugging Face](https://huggingface.co/ujjwalpatil) • [ujjwalpatil163@gmail.com](mailto:ujjwalpatil163@gmail.com) • +91 8329426463

---

## Executive Summary

A full-stack developer portfolio built to showcase practical **Python backend engineering**, **Retrieval-Augmented Generation (RAG)** workflows, and **LLM-powered applications**.

Built with a **React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion** frontend and a modular **FastAPI + Pydantic + SQLAlchemy / SQLite** backend, featuring interactive system architecture diagrams, dedicated project case study routes, and an automated root-folder resume viewer and sync pipeline.

---

## Featured Projects

| Project | Live App | Source Code | Technical Architecture & Key Highlights |
| :--- | :---: | :---: | :--- |
| **DocuChat** | *Local / Repo* | [GitHub](https://github.com/UjjwalPatil01/docuchat) | **RAG Document Q&A Assistant**<br>• Python + LangChain (`PyPDFLoader`, `RecursiveCharacterTextSplitter`) pipeline for PDF Q&A.<br>• Semantic embeddings (`Sentence Transformers` / `all-MiniLM-L6-v2`) and `FAISS` similarity search.<br>• Hugging Face language models via LangChain generating context-grounded answers with page citations in Streamlit. |
| **CodeNova** | [Live App](https://codenova-ui.onrender.com/) | [GitHub](https://github.com/UjjwalPatil01/ai-code-reviewer) | **AI-Powered Code Reviewer**<br>• Python Flask backend integrated with Google Gemini API and Pydantic validation.<br>• Asynchronous review workflows using Celery and Redis, JWT authentication, bcrypt hashing, and SQLite review history.<br>• React + Vite + Monaco Editor interface containerized with Docker Compose and deployed on Render. |
| **MoodMate** | [Live App](https://mood-mate-web-app.vercel.app/) | [GitHub](https://github.com/MoodMate-WebApp/MoodMate-WebApp) | **Multilingual NLP Sentiment Analysis (Team Project)**<br>• Contributed asynchronous FastAPI services for Marathi, Hindi, and English sentiment analysis.<br>• Integrated the team's trained `XLM-RoBERTa` transformer model (PyTorch / Hugging Face) with Pydantic validation.<br>• Connected Supabase authentication and PostgreSQL persistence for user workflows. |

### Experience, Credentials & Publication
- **Web Development Intern — CodSoft (June 2025, Remote)**: Built responsive web components, integrated frontend interfaces with backend REST APIs, and maintained structured Git/GitHub workflows ([Certificate](https://drive.google.com/file/d/1lTALvPOyoUkAUFBKGIt5xG4LVyw_gurJ/view?usp=drive_link)).
- **TCS iON NQT–IT — Python Programming (Sep 2026)**: Python Programming Score **93.99%** (`563.96/600`) | Overall NQT Score **74.05%** (`2221.36/3000`) ([Scorecard](https://drive.google.com/file/d/1MZQkSTr_mH8i-ZTkD7gEzNJ6g85P0qMB/view?usp=drive_link)).
- **AWS Training & Certification (Sep 2026)**: *Foundations of Prompt Engineering* ([Certificate](https://drive.google.com/file/d/1_7bYRKiegAxr77kyjaRfu9_iR-dtLF0S/view?usp=drive_link)).
- **freeCodeCamp (Oct 2023)**: *Responsive Web Design* (~300 hours coursework) ([Certificate](https://drive.google.com/file/d/1-psZoAkYIDwFPMrPV3lNDpLMf8rwFaHB/view?usp=drive_link)).
- **NPTEL — IIT Kanpur (Jan–Mar 2023)**: *C Programming* (*Introduction to Programming in C*, Elite 63%) ([Certificate](https://drive.google.com/file/d/199TlJQY69D1VRpCDb96kwq1GwfGGsUpc/view?usp=drive_link)).
- **Published Paper (May 2026)**: *"AI-Driven Mental Health Detection from Social Media Posts in a Regional Language"* in *IJSCI* — **84.80%** validation accuracy on MahaSent using XLM-RoBERTa ([Paper PDF](https://drive.google.com/file/d/1m1seH4rRbHPOUZwkV8OzETIHUjNTpPrJ/view?usp=drive_link) | [Certificate](https://drive.google.com/file/d/1VgQm0vmIqzLZol7o3Z0mS64PRc29boZT/view?usp=drive_link)).

---

## Architecture & UX Highlights

1. **Interactive Pipeline Console & Architecture Diagrams**:
   Interactive stage selector in the hero (`HeroNeuralVisual.tsx`) and custom SVG architecture diagrams (`ArchitectureDiagram.tsx`) for DocuChat, CodeNova, and MoodMate, plus dedicated `/projects/:slug` case study routes.
2. **In-App Resume Viewer Modal + Automatic Root Sync**:
   Accessible modal (`aria-modal="true"`, `Escape` to close, new-tab and download actions) backed by a custom Vite plugin (`syncResumePlugin` in `frontend/vite.config.ts`) that syncs the latest PDF from `RESUME_PUT_HERE/` to `frontend/public/resume.pdf`.
3. **Subtle Two-Layer Custom Cursor (`CustomCursor.tsx`)**:
   Minimal inner dot + cyan-to-violet outer ring enabled only on fine-pointer hover devices, respecting `prefers-reduced-motion` and preserving native text-input I-beam and iframe cursors.
4. **Hardened FastAPI Contact Backend**:
   - `GET /api/health` — Service readiness & database connectivity probe.
   - `POST /api/contact` — Sliding-window hashed-IP rate limiting, honeypot & link-flooding spam protection, Pydantic v1/v2 validation, SQLite/SQLAlchemy persistence, optional SMTP notifications, and frontend `mailto:` fallback.

---

## Repository Structure

```text
ujjwal-ai-portfolio/
├── RESUME_PUT_HERE/           # Drop latest resume PDF here for automatic build sync
│   └── Ujjwal_Pradip_Patil_Resume.pdf
├── frontend/                  # React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion
│   ├── public/
│   │   ├── resume.pdf         # Synced by Vite plugin from RESUME_PUT_HERE/
│   │   ├── og-preview.png     # 1200x630 Open Graph / Twitter social preview banner
│   │   ├── favicon.svg        # Custom ujjwal.ai monogram brand SVG
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/
│   │   │   ├── animations/    # CustomCursor, HeroNeuralVisual, Reveal
│   │   │   ├── layout/        # Responsive Navbar & Footer
│   │   │   ├── projects/      # ProjectCard, ArchitectureDiagram & CaseStudyModal
│   │   │   ├── sections/      # Hero, TechProofStrip, Projects, About, Skills, Experience, Education, Research, Certifications, Contact
│   │   │   └── ui/            # ResumeViewerModal, ScrollProgressBar, SectionHeading, Badge, Button
│   │   ├── context/           # ResumeModalContext (Global in-app preview state)
│   │   ├── data/              # portfolioData.ts (Single source of truth)
│   │   ├── hooks/             # useActiveSection, useReducedMotion
│   │   ├── lib/               # FastAPI client & contact form validation
│   │   ├── pages/             # HomePage, ProjectDetailPage (/projects/:slug), NotFoundPage
│   │   ├── styles/            # Tailwind CSS design system & glassmorphism tokens
│   │   ├── types/             # Strict TypeScript definitions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.ts         # Includes syncResumePlugin
├── backend/                   # Python FastAPI + Pydantic + SQLAlchemy/SQLite API
│   ├── app/
│   │   ├── api/routes/        # GET /api/health & POST /api/contact
│   │   ├── core/              # Config, JSON logging & IP rate limiter
│   │   ├── db/                # SQLite / SQLAlchemy database session manager
│   │   ├── models/            # ContactMessage ORM model
│   │   ├── schemas/           # Pydantic validation & spam-filter schemas
│   │   ├── services/          # Contact persistence & optional SMTP notification
│   │   └── main.py            # FastAPI app factory & security headers middleware
│   ├── tests/                 # Automated Pytest suite (14 tests)
│   ├── data/
│   │   └── .gitkeep           # Ignored SQLite runtime database volume
│   ├── Dockerfile
│   ├── pytest.ini
│   └── requirements.txt
├── docs/                      # Architecture, Deployment, Link & Build Reports
├── .github/workflows/
│   └── ci.yml                 # Automated GitHub Actions CI pipeline
├── docker-compose.yml         # Full-stack containerized local environment
├── render.yaml                # Render cloud deployment blueprint
├── HOW_TO_UPDATE_RESUME.md    # 1-step resume update instructions
├── README.md                  # Root documentation
└── .gitignore                 # Excludes .env, node_modules/, .venv/, dist/, *.db
```

---

## Local Development & Quick Start

### 1. Prerequisites
- **Node.js**: v18+ (v20+ recommended)
- **Python**: 3.10+ (tested on Python 3.11 & 3.13)
- **Git**

### 2. Start the Backend API (FastAPI)

```powershell
# Windows PowerShell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

```bash
# macOS / Linux / Bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
- **Health Check:** `http://127.0.0.1:8000/api/health`
- **Interactive Swagger Docs:** `http://127.0.0.1:8000/api/docs`

### 3. Start the Frontend Client (React + Vite)

Open a new terminal window:

```powershell
# Windows PowerShell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

```bash
# macOS / Linux / Bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open **`http://localhost:5173`** in your browser.
Vite proxies `/api/*` requests to the running FastAPI server at `http://127.0.0.1:8000`.

### 4. Run Automated Checks & Tests

```powershell
# Frontend Checks
cd frontend
npm run typecheck
npm run lint
npm run build

# Backend Pytest Suite
cd ../backend
.\.venv\Scripts\Activate.ps1
python -m pytest -q
```

### 5. Environment & Deployment

- **Frontend Environment (`frontend/.env.example`):** Set `VITE_API_BASE_URL` to your deployed FastAPI origin in production (leave unset locally to use Vite's `/api` proxy).
- **Backend Environment (`backend/.env.example`):** Configure `APP_ENV`, `CORS_ORIGINS`, `SQLITE_DB_PATH` (or `DATABASE_URL`), `RATE_LIMIT_*`, and optional `SMTP_*` variables.
- **Deployment:** Frontend deploys to Vercel (`frontend/vercel.json`, serving `/resume.pdf` with `X-Frame-Options: SAMEORIGIN` and `/og-preview.png` statically); backend deploys to Render (`render.yaml`) or Docker (`docker-compose.yml`). See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for full steps.

---

## Attribution

Built by **Ujjwal Pradip Patil**.

Open to **Python Backend Developer**, **Junior Generative AI Engineer**, and **LLM Application Developer** roles.
