# CareerOS AI — Product Requirements Document

**Version:** 1.0  
**Status:** Approved for Development  
**Last Updated:** June 12, 2026  
**Product:** CareerOS AI — Personal AI Career Operating System

---

## 1. Executive Summary

CareerOS AI is a **personal career intelligence platform** designed for a single user to discover internship and career opportunities, identify skill gaps, build learning roadmaps, track applications, and become internship-ready for top global companies.

Unlike generic job boards or learning platforms, CareerOS AI answers five daily questions:

1. What opportunities can I apply for today?
2. What skills am I missing?
3. What should I learn next?
4. How close am I to my dream company?
5. What should I do this week to improve my chances?

**Product positioning:** LinkedIn + Notion + Linear + Levels.fyi + LeetCode + Duolingo — unified into one premium personal operating system.

---

## 2. Problem Statement

### Current Pain Points

| Pain Point | Impact |
|------------|--------|
| Opportunities scattered across 50+ platforms | Missed deadlines, duplicate effort |
| No unified skill gap view | Unclear learning priorities |
| Manual application tracking | Lost context, missed follow-ups |
| Generic learning content | No role/company-specific path |
| No readiness quantification | Anxiety about "am I ready?" |
| No AI career coaching | Decisions made without data |

### Solution

A single platform that **aggregates**, **analyzes**, **recommends**, **tracks**, and **coaches** — powered by structured data and AI.

---

## 3. Goals & Success Metrics

### Primary Goals

| Goal | Target |
|------|--------|
| Daily actionable insights | Dashboard loads < 2s with today's priorities |
| Opportunity coverage | 500+ tracked sources across 8+ regions |
| Match accuracy | Skill-based match within ±10% of manual assessment |
| Application tracking | 100% of applications with stage + deadline visibility |
| Learning clarity | Complete roadmap generated for any missing skill set |
| Readiness transparency | Per-company readiness score updated weekly |

### Success Metrics (Personal KPIs)

- Applications submitted per week
- Interview conversion rate
- Skill completion rate
- Readiness score trend (monthly)
- Deadline adherence rate (% applied before close)
- Weekly report engagement

---

## 4. Scope

### In Scope (v1 → v2)

- Opportunity discovery engine (aggregated + manual + scraped)
- Advanced search & filtering
- Dream company tracker
- Global opportunity map
- Application tracker (full pipeline)
- Closing risk / urgency system
- AI resume analyzer (multi-version)
- Internship match engine
- Skill gap analysis
- Learning roadmap engine
- Career roadmap generator (13 roles)
- Learning hub
- Project recommendation + auto builder
- Personal skill tracker
- Internship readiness score
- AI career coach (chat)
- Weekly career report
- Achievement system
- Company preparation hub
- Interview preparation suite
- Networking tracker
- Trending skills engine
- Market intelligence
- Analytics dashboard
- Google + GitHub authentication
- Dark/light mode premium UI

### Out of Scope

- Multi-user / SaaS features
- Subscription / payment / billing
- Public marketplace
- Mobile native apps (PWA acceptable later)
- Real-time social networking
- Employer-facing features

---

## 5. Target User

### Primary Persona: The Ambitious Student (You)

See `02-USER-PERSONAS.md` for full detail.

**Summary:** Single-user, highly motivated student targeting internships at FAANG, finance, robotics, aerospace, and top global companies across USA, Japan, Australia, Europe, and Singapore.

---

## 6. Functional Requirements

### 6.1 Opportunity Discovery Engine

**FR-OD-001:** System shall aggregate opportunities from configured sources (APIs, RSS, scrapers, manual entry).

**FR-OD-002:** Opportunity types: Internships, Graduate Programs, Fellowships, Research, Ambassador Programs, Hackathons, Competitions, Scholarships, Open Source Programs.

**FR-OD-003:** Company coverage per spec (Big Tech, Finance, Big 4, Robotics, Aerospace, Semiconductor, Japanese, Australian, European).

**FR-OD-004:** Each opportunity record shall include: company, role, country, location, work mode, duration, salary/stipend, required/preferred skills, eligibility, visa sponsorship, intl-student-friendly, deadline, application link.

**FR-OD-005:** Background job shall run scheduled scraping/sync every 6 hours.

### 6.2 Opportunity Dashboard

**FR-DASH-001:** Filter views: Newly Opened, Trending, Closing Soon, Saved, Applied, Rejected, Interview, Offer.

**FR-DASH-002:** Display urgency indicators (Green/Yellow/Red) with days remaining and priority score.

**FR-DASH-003:** Advanced search: company, country, skill, domain, salary, duration, work mode, visa, intl-student, opportunity type.

### 6.3 Dream Company Tracker

**FR-DC-001:** User can select unlimited dream companies.

**FR-DC-002:** Per company: open roles, skill requirements, readiness score, missing skills, hiring process, interview stages, suggested roadmap.

**FR-DC-003:** Dedicated premium profile page per dream company.

### 6.4 Global Opportunity Map

**FR-MAP-001:** Interactive world map with opportunity density by region (USA, Japan, Australia, Germany, Singapore, Europe).

**FR-MAP-002:** Click region → filtered opportunity list.

### 6.5 Application Tracker

**FR-APP-001:** Track: applied date, stage, OA date/result/platform, interview dates, recruiter, notes, documents, follow-ups, outcome.

**FR-APP-002:** Stages: Interested → Applied → Resume Screening → OA → Technical Interview → HR Interview → Final Round → Offer / Rejected.

**FR-APP-003:** Kanban + table views.

### 6.6 AI Resume Analyzer

**FR-RES-001:** Upload PDF/DOCX resume.

**FR-RES-002:** Generate: ATS score, missing keywords, feedback, formatting analysis, company-specific recommendations.

**FR-RES-003:** Support versions: Software, AI, Robotics, Finance, Mechatronics.

### 6.7 Match & Readiness Engines

**FR-MATCH-001:** Per opportunity: match %, missing skills, resume compatibility, interview readiness.

**FR-READY-001:** Global readiness score 0–100 based on skills, projects, resume, DSA, experience, certifications.

**FR-READY-002:** Per dream company readiness score with breakdown.

### 6.8 Skill Gap & Learning

**FR-SKILL-001:** Compare user skills vs opportunity requirements with importance, difficulty, estimated time.

**FR-LEARN-001:** Generate staged learning roadmaps (10+ stages) with resources, projects, assessments.

**FR-LEARN-002:** Career roadmaps for 13 target roles (beginner → internship-ready).

**FR-LEARN-003:** Learning hub per skill: docs, books, courses, certs, YouTube, practice sites, projects.

### 6.9 AI Features

**FR-AI-001:** Career coach chat with context (skills, goals, applications, readiness).

**FR-AI-002:** Weekly automated career report.

**FR-AI-003:** Project recommendation + auto builder (architecture, structure, plan).

**FR-AI-004:** Interview prep: technical, behavioral, company-specific, mock interviews.

**FR-AI-005:** Opportunity recommendation engine (continuous, personalized).

### 6.10 Alerts & Notifications

**FR-ALERT-001:** New opportunities, closing soon, deadline approaching, skill matches, dream company openings.

**FR-ALERT-002:** In-app notification center + optional email digest.

### 6.11 Analytics & Intelligence

**FR-ANALYTICS-001:** Applications funnel, acceptance rate, skill growth, category/country distribution.

**FR-MARKET-001:** Salary trends, country demand, hiring trends, emerging roles, trending skills.

### 6.12 Achievements

**FR-ACH-001:** Unlock achievements for milestones (first application, first interview, 50 LeetCode, skill mastery, etc.).

---

## 7. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | LCP < 2.5s, dashboard TTI < 3s |
| Availability | 99.5% uptime (personal use) |
| Security | OAuth only, httpOnly sessions, rate limiting, input validation |
| Accessibility | WCAG 2.1 AA |
| Responsive | Mobile-first, tablet collapsible sidebar, desktop optimized |
| Data | PostgreSQL with daily backups (Supabase) |
| AI | OpenAI API with fallback, structured outputs, context caching |
| Logging | Structured JSON logs, error tracking (Sentry optional) |

---

## 8. Technical Constraints

| Layer | Choice |
|-------|--------|
| Frontend | Next.js 15, React, TypeScript, Tailwind, shadcn/ui, Framer Motion |
| State | TanStack Query + Zustand |
| Backend | Next.js API Routes + background jobs (BullMQ/Inngest) |
| Database | PostgreSQL via Prisma on Supabase |
| Auth | Auth.js v5 — Google + GitHub |
| AI | OpenAI GPT-4o (structured) |
| Deploy | Vercel (frontend) + Railway (workers) + Supabase (DB) |

---

## 9. Assumptions & Dependencies

- Single authenticated user (personal deployment)
- OpenAI API key available for AI features
- Opportunity data partially seeded + scraped (legal/ToS compliant sources)
- User provides own resume files
- Google Maps or Mapbox for global map visualization

---

## 10. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Scraping blocked by sites | Manual entry + RSS + official APIs where available |
| AI cost | Caching, batch reports, rate limits |
| Scope creep | Strict MVP vs Advanced phasing (see `14-MVP-VS-ADVANCED.md`) |
| Data staleness | Scheduled sync + "last updated" badges |
| Over-engineering | Single-user simplifies auth/RBAC |

---

## 11. Release Phases

See `12-DEVELOPMENT-ROADMAP.md` for full timeline.

| Phase | Focus | Duration |
|-------|-------|----------|
| Phase 0 | Planning & architecture | Week 1 |
| Phase 1 | Foundation + auth + design system | Weeks 2–3 |
| Phase 2 | Opportunities + applications + dashboard | Weeks 4–6 |
| Phase 3 | Skills + roadmaps + learning hub | Weeks 7–9 |
| Phase 4 | AI features (coach, resume, match) | Weeks 10–12 |
| Phase 5 | Analytics, map, market intel, polish | Weeks 13–15 |

---

## 12. Approval

This PRD defines the complete vision for CareerOS AI. Development proceeds per the 15-step process with coding beginning only after all planning artifacts are complete.
