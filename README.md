<div align="center">

# CareerOS AI

**Your AI-powered launchpad to top tech internships**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres-181818?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![License](https://img.shields.io/badge/License-Private-64748B?style=for-the-badge)](#)

</div>

---

## Companies We Track

<div align="center">
  <a href="https://www.nvidia.com/en-us/about-nvidia/careers/" title="NVIDIA Careers">
    <img src="https://cdn.simpleicons.org/nvidia/76B900" height="48" alt="NVIDIA" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://openai.com/careers/" title="OpenAI Careers">
    <img src="https://api.iconify.design/simple-icons/openai.svg?color=%2310A37F" height="48" alt="OpenAI" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.anthropic.com/careers" title="Anthropic Careers">
    <img src="https://cdn.simpleicons.org/anthropic/D97757" height="48" alt="Anthropic" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://careers.google.com" title="Google Careers">
    <img src="https://cdn.simpleicons.org/google/4285F4" height="48" alt="Google" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.metacareers.com/" title="Meta Careers">
    <img src="https://cdn.simpleicons.org/meta/0081FB" height="48" alt="Meta" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://careers.microsoft.com/" title="Microsoft Careers">
    <img src="https://api.iconify.design/logos/microsoft-icon.svg" height="48" alt="Microsoft" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.apple.com/careers/" title="Apple Careers">
    <img src="https://cdn.simpleicons.org/apple/A2AAAD" height="48" alt="Apple" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.amazon.jobs/" title="Amazon Jobs">
    <img src="https://api.iconify.design/simple-icons/amazon.svg?color=%23FF9900" height="48" alt="Amazon" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.tesla.com/careers" title="Tesla Careers">
    <img src="https://cdn.simpleicons.org/tesla/E31937" height="48" alt="Tesla" />
  </a>
</div>

<p align="center">
  <sub>Tracks internships, research roles, fellowships, and graduate programs across 34+ top AI labs, Big Tech, and quant firms.</sub>
</p>

---

## What It Does

- 🔍 **Opportunity Search & Smart Matching** — Discover and filter roles across global zones (`USA`, `Japan`, `Australia`, `Germany`, `Singapore`, `Europe`, `Remote`) and tracks (`Internship`, `Research`, `Fellowship`, `Graduate`, `Open Source`, `Hackathon`) with visa sponsorship badges, deadline urgency indicators, and a `⌘K` command palette.
- 📋 **10-Stage Application Pipeline** — Manage your entire funnel across `Interested`, `Applied`, `Resume Screening`, `Online Assessment`, `Technical Interview`, `HR Interview`, `Final Round`, `Offer`, `Rejected`, and `Withdrawn` with interview round tracking.
- 🤖 **AI Career Coach & Resume Analyzer** — Chat with a profile-aware AI coach (via Groq `llama-3.3-70b-versatile` or OpenAI `gpt-4o-mini` with a built-in fallback), upload resumes, extract keywords, and rank internship matches by skill coverage.
- 📊 **Readiness Score, Skills & Learning Roadmaps** — Monitor weighted internship readiness against core technical skills, track DSA problems solved and daily learning streaks, and generate multi-stage learning roadmaps.
- 🏢 **Company Dossiers & Referral Network** — Browse company hiring stages, offer timelines, and sponsorship policies while tracking recruiter, alumni, and employee referral connections.
- 🖥️ **Web + Desktop Experience** — Built with Next.js App Router for Vercel deployment and packaged with Electron (`main.js`, `preload.js`) for macOS desktop builds.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & UI** | Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS 3.4, Framer Motion, Lucide React, `next-themes` |
| **State & Data Fetching** | TanStack React Query v5, Zustand v5 |
| **Database & Backend** | Next.js API Route Handlers, Prisma 5, PostgreSQL (Supabase), `@supabase/supabase-js` |
| **AI Integrations** | Groq API (`llama-3.3-70b-versatile`) & OpenAI API (`gpt-4o-mini`) |
| **Desktop & Hosting** | Electron 33 (`electron-builder`), Vercel (`vercel.json`) |

---

## Screenshots

<div align="center">

### Command Dashboard
<img src="docs/screenshots/dashboard.png" alt="CareerOS AI Dashboard" width="90%" />

### Opportunity Discovery & Match Scoring
<img src="docs/screenshots/opportunities.png" alt="CareerOS AI Opportunities" width="90%" />

### AI Career Coach
<img src="docs/screenshots/ai-coach.png" alt="CareerOS AI Career Coach" width="90%" />

</div>

---

## Getting Started

### 1. Clone and install dependencies

```bash
git clone https://github.com/alshadnjr/careeros-ai.git
cd careeros-ai
npm install
```

*(Running `npm install` automatically triggers `postinstall` → `prisma generate`.)*

### 2. Configure environment variables

Create `.env` and `.env.local` in the project root with the following variables:

| Variable | Purpose |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL / Supabase connection string for Prisma |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anonymous key |
| `GROQ_API_KEY` | Optional Groq API key for AI Coach (preferred when set) |
| `OPENAI_API_KEY` | Optional OpenAI API key fallback for AI Coach |

### 3. Set up the database with Prisma

```bash
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
```

### 4. Run the app

```bash
npm run dev        # Start the Next.js development server
npm run build      # Build the production Next.js bundle
npm run start      # Start the production Next.js server
npm run lint       # Run ESLint checks
npm run electron   # Launch the Electron desktop app
npm run pack       # Package the macOS app with electron-builder
npm run app:build  # Build distributable desktop installers
```

---

<div align="center">

Built by **Alshadh** ([alshadnjr](https://github.com/alshadnjr))

</div>
