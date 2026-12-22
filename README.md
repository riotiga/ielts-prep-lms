# IELTS Preparation LMS (Writing & Speaking)

Interactive Learning Management System for IELTS Preparation built with zero-dependency Python 3.12 + SQLite backend and modular frontend.

## Features
- **Account Login & Registration** with per-user persistent progress.
- **Dashboard Analytics**: module progress donut chart, band score trend chart, 4-criteria average breakdown, and practice submission history.
- **Modular Course Architecture**:
  - **Writing Module** (Chapters 1–6, sequential unlock enforced on frontend & backend).
  - **Speaking Module** (modular slot ready in `public/js/data/speaking_module.js`).
- **Chapter 6 Practice Studio**: 10 authentic IELTS prompts (5 Task 1 + 5 Task 2), countdown timer, live word counter, and **AI Examiner** aligned with the official **IELTS Writing Band Descriptors (Updated May 2023)** (4 criteria + Positive & Negative Features).

## Run Locally
```bash
python server.py
```
Open `http://127.0.0.1:8765`.

## Deploy Online (GitHub → Render / Railway)
1. Push this folder to a GitHub repository.
2. Connect the repository on **Render.com** (`render.yaml` is already configured) or **Railway.app** (`Procfile` is already configured).
3. *(Optional)* Set environment variable `GEMINI_API_KEY` to enable Gemini 2.5 Flash AI Examiner for all learners automatically.
4. *(Recommended)* Attach a Persistent Disk/Volume and set `DB_PATH=/data/lms_data.db` so learner accounts and scores persist across deployments.
