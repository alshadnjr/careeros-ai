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
  <a href="https://nvidia.com/careers" title="NVIDIA Careers">
    <img src="https://cdn.simpleicons.org/nvidia/76B900" height="48" alt="NVIDIA" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://openai.com/careers" title="OpenAI Careers">
    <img src="https://api.iconify.design/simple-icons/openai.svg?color=%23ffffff" height="48" alt="OpenAI" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.anthropic.com/careers" title="Anthropic Careers">
    <img src="https://cdn.simpleicons.org/anthropic/FFFFFF" height="48" alt="Anthropic" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://careers.google.com" title="Google Careers">
    <img src="https://cdn.simpleicons.org/google/4285F4" height="48" alt="Google" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://metacareers.com" title="Meta Careers">
    <img src="https://cdn.simpleicons.org/meta/0081FB" height="48" alt="Meta" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://careers.microsoft.com" title="Microsoft Careers">
    <img src="https://api.iconify.design/logos/microsoft-icon.svg" height="48" alt="Microsoft" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://apple.com/jobs" title="Apple Jobs">
    <img src="https://cdn.simpleicons.org/apple/FFFFFF" height="48" alt="Apple" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://amazon.jobs" title="Amazon Jobs">
    <img src="https://api.iconify.design/simple-icons/amazon.svg?color=%23ff9900" height="48" alt="Amazon" />
  </a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://tesla.com/careers" title="Tesla Careers">
    <img src="https://cdn.simpleicons.org/tesla/CC0000" height="48" alt="Tesla" />
  </a>
</div>

<p align="center">
  <sub>Tracks internships, research roles, and fellowships across 34+ top AI labs, Big Tech, and quant firms.</sub>
</p>

---

## What It Does

- 🎯 **Opportunity Discovery & Filtering** — Search internships, graduate programs, fellowships, and research roles across 34+ seeded companies with filters for region, track, visa sponsorship, and deadline urgency.
- 📋 **10-Stage Application Pipeline** — Track every application from `Interested` and `Applied` through `Resume Screening`, `Online Assessment`, `Technical` / `HR` / `Final` interviews, and `Offer`.
- 📄 **Resume Upload & Skill-Gap Matching** — Upload resumes and score keyword and skill coverage against active internships based on your tracked skill proficiencies.
- 🤖 **AI Career Coach & Readiness** — Chat with a profile-aware AI coach (powered by Groq `llama-3.3-70b-versatile` or OpenAI `gpt-4o-mini` with built-in fallback), inspect weighted readiness scores, and follow personalized learning roadmaps.
- 🤝 **Network, Referrals & Streaks** — Manage recruiter and employee connections with referral statuses, earn achievement badges, track daily learning streaks, and jump anywhere with the `⌘K` command palette.
- 🖥️ **Web & Desktop Support** — Runs as a Next.js App Router web app configured for Vercel deployment alongside an Electron desktop wrapper (`main.js` / `preload.js`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS 3.4, Framer Motion, Lucide React, `next-themes` |
| **State & Data Fetching** | TanStack React Query v5, Zustand v5 |
| **Database & Backend** | Prisma 5, PostgreSQL (Supabase), `@supabase/supabase-js` |
| **AI Coach** | Groq API (`llama-3.3-70b-versatile`) / OpenAI API (`gpt-4o-mini`) |
| **Desktop & Deployment** | Electron 33 (`electron-builder`), Vercel (`vercel.json`) |

---

## Getting Started

### 1. Clone and install dependencies

```bash
git clone https://github.com/alshadnjr/careeros-ai.git
cd careeros-ai
npm install
```

*(Running `npm install` also executes `postinstall` → `prisma generate`.)*

### 2. Configure environment variables

Create `.env` and `.env.local` in the project root with the following variable names:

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
npm run dev       # Start the Next.js development server
npm run build     # Build the production Next.js bundle
npm run start     # Start the production server
npm run lint      # Run ESLint checks
npm run electron  # Launch the Electron desktop wrapper
npm run pack      # Package macOS desktop app via electron-builder
npm run app:build # Build desktop installers via electron-builder
```

---

<div align="center">

Built by **Alshadh** ([alshadnjr](https://github.com/alshadnjr))

</div>
