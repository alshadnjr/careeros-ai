# CareerOS AI — MVP vs Advanced Feature Plan

## MVP (Phases 1–3, Weeks 1–9)

**Goal:** Daily usable career operating system with opportunities, tracking, skills, and readiness.

### MVP Includes

| Category | Features |
|----------|----------|
| **Auth** | Google + GitHub login, session management |
| **Onboarding** | Goals, dream companies, initial skills |
| **Dashboard** | Today panel, urgency list, recommendations, skill progress, funnel |
| **Opportunities** | List, filters, search, detail, save, urgency badges |
| **Applications** | Kanban tracker, stages, notes, dates |
| **Dream Companies** | Select, profile page, open roles, readiness |
| **Skills** | Tracker with proficiency %, gap analysis |
| **Roadmaps** | AI-generated skill roadmaps, interactive tree, progress |
| **Readiness** | Overall score, per-company score, Readiness Center |
| **Match Engine** | Match % per opportunity, missing skills |
| **Learning Hub** | Curated resources per skill (seeded) |
| **Design** | Dark/light mode, responsive, skeleton/empty/error states |
| **Data** | 80+ companies seeded, 50+ opportunities, 100+ skills |

### MVP Excludes

- AI resume analyzer
- AI career coach
- Weekly reports
- Global map
- Market intelligence
- Achievement system
- Networking tracker
- Interview prep suite
- Background scraping
- Project auto-builder
- Analytics dashboard (full)

---

## Advanced (Phases 4–5, Weeks 10–15)

### Advanced Tier 1 (High Value)

| Feature | Value |
|---------|-------|
| AI Resume Analyzer | ATS optimization, company-specific tips |
| AI Career Coach | Personalized career guidance |
| AI Opportunity Recommendations | Proactive matching |
| Weekly Career Report | Automated strategy review |
| Interview Prep Suite | Company-specific preparation |
| Company Prep Hub | Hiring process intelligence |

### Advanced Tier 2 (Enhancement)

| Feature | Value |
|---------|-------|
| Global Opportunity Map | Geographic exploration |
| Analytics Dashboard | Full funnel + trend analysis |
| Achievement System | Motivation + gamification |
| Project Recommendation | Portfolio building guidance |
| Auto Project Builder | AI-generated project plans |
| Career Roadmaps (13 roles) | Full beginner → intern-ready paths |

### Advanced Tier 3 (Infrastructure)

| Feature | Value |
|---------|-------|
| Background Scraping | Automated opportunity discovery |
| Market Intelligence | Salary/hiring trends |
| Trending Skills Engine | Market demand data |
| Networking Tracker | Referral pipeline |
| Internship Alerts | Real-time notifications |
| Command Palette | Power-user navigation |

---

## Decision Matrix

| Feature | MVP? | Rationale |
|---------|------|-----------|
| Dashboard | ✅ MVP | Core daily value |
| Opportunities | ✅ MVP | Primary data entity |
| Applications | ✅ MVP | Pipeline tracking essential |
| Readiness Score | ✅ MVP | Key differentiator |
| Skill Roadmaps | ✅ MVP | Learning guidance critical |
| AI Coach | ❌ Advanced | Requires solid data foundation |
| Resume Analyzer | ❌ Advanced | AI-heavy, needs upload infra |
| Global Map | ❌ Advanced | Visual enhancement, not core |
| Scraping | ❌ Advanced | Seed data sufficient for MVP |
| Achievements | ❌ Advanced | Gamification layer |

---

## MVP Success Criteria

- [ ] Sign in and reach dashboard in < 30 seconds
- [ ] View 50+ opportunities with working filters
- [ ] Track 5+ applications through pipeline
- [ ] See readiness score with breakdown
- [ ] Generate a learning roadmap for missing skills
- [ ] Select 3+ dream companies with readiness per company
- [ ] Dashboard answers all 5 daily questions
- [ ] Dark mode looks premium on desktop and mobile
- [ ] No placeholder/dummy data in production views

---

## Post-MVP Iteration Plan

| Iteration | Focus | Timeline |
|-----------|-------|----------|
| v1.1 | AI Coach + Resume Analyzer | +2 weeks |
| v1.2 | Interview Prep + Company Hub | +2 weeks |
| v1.3 | Analytics + Map + Reports | +2 weeks |
| v1.4 | Scraping + Alerts + Achievements | +2 weeks |
| v2.0 | Full feature parity per PRD | +4 weeks |
