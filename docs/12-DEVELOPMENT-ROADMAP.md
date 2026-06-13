# CareerOS AI — Development Roadmap

## Timeline Overview (15 Weeks)

```
Week  1       2-3       4-6       7-9       10-12     13-15
      │         │         │         │         │         │
      ▼         ▼         ▼         ▼         ▼         ▼
   Phase 0   Phase 1   Phase 2   Phase 3   Phase 4   Phase 5
   Planning  Foundation Opps+Apps Skills+   AI        Polish+
                       +Dash     Ready     Features  Deploy
```

---

## Phase 0: Planning & Architecture (Week 1) ✅

- [x] PRD
- [x] User personas
- [x] User flows
- [x] Information architecture
- [x] Database schema design
- [x] API architecture
- [x] Folder structure
- [x] Design system
- [x] Wireframes
- [x] Feature breakdown
- [x] Technical architecture
- [x] MVP vs Advanced plan

---

## Phase 1: Foundation (Weeks 2–3)

### Week 2
- [ ] Scaffold Next.js 15 + TypeScript + Tailwind
- [ ] Install shadcn/ui + core components
- [ ] Setup Prisma + PostgreSQL schema (full)
- [ ] Run initial migration
- [ ] Auth.js: Google + GitHub login
- [ ] Middleware: auth guard + rate limiting
- [ ] Design system implementation (globals.css, tokens)
- [ ] Layout shell: sidebar, header, mobile nav
- [ ] Theme toggle (dark/light)
- [ ] Seed companies (80+ companies)

### Week 3
- [ ] Onboarding wizard (goals, dream companies, skills)
- [ ] Command palette (⌘K)
- [ ] API response envelope + error handling
- [ ] Zod validation schemas
- [ ] TanStack Query setup
- [ ] Zustand stores (UI, filters)
- [ ] Empty/loading/error state components
- [ ] Seed skills (100+ skills)
- [ ] Seed achievements
- [ ] README + .env.example

**Milestone:** User can sign in, complete onboarding, navigate all pages (shell).

---

## Phase 2: Opportunities + Applications + Dashboard (Weeks 4–6)

### Week 4
- [ ] Opportunity CRUD API
- [ ] Opportunity list page with filters
- [ ] Advanced search
- [ ] Opportunity detail page
- [ ] Urgency badge system
- [ ] Save/unsave opportunities
- [ ] Seed 50+ sample opportunities

### Week 5
- [ ] Application tracker API
- [ ] Kanban board view
- [ ] Table view toggle
- [ ] Application detail (notes, dates, stages)
- [ ] Dream company list + add/remove
- [ ] Dream company profile page (basic)

### Week 6
- [ ] Mission Control dashboard (full)
- [ ] Today panel with priority algorithm
- [ ] Urgent deadlines widget
- [ ] Recommended opportunities widget
- [ ] Application funnel mini-chart
- [ ] Skill progress widget
- [ ] Mobile responsive pass
- [ ] Notification center (basic)

**Milestone:** Full opportunity discovery + application tracking + daily dashboard.

---

## Phase 3: Skills + Roadmaps + Readiness (Weeks 7–9)

### Week 7
- [ ] Skill tracker API + UI
- [ ] Skill detail page with resources
- [ ] Skill gap analysis engine
- [ ] Gap analysis UI component
- [ ] Learning hub (resource library)

### Week 8
- [ ] Roadmap data model + API
- [ ] AI roadmap generator (skill-based)
- [ ] Interactive roadmap tree visualization
- [ ] Stage completion tracking
- [ ] Career roadmap generator (13 roles, seeded templates)

### Week 9
- [ ] Readiness score calculator
- [ ] Match engine
- [ ] Readiness Center page (flagship)
- [ ] Per-company readiness breakdown
- [ ] Readiness history chart
- [ ] Score recalculation cron job

**Milestone:** Complete learning + readiness intelligence system.

---

## Phase 4: AI Features (Weeks 10–12)

### Week 10
- [ ] Resume upload (Supabase Storage)
- [ ] AI resume analyzer
- [ ] Multi-resume version management
- [ ] Analysis results UI

### Week 11
- [ ] AI career coach (chat with streaming)
- [ ] Context builder (skills, readiness, apps)
- [ ] Conversation history
- [ ] AI opportunity recommendation engine

### Week 12
- [ ] Project recommendation engine
- [ ] Auto project builder (AI)
- [ ] Interview prep suite
- [ ] Company preparation hub (seeded content)
- [ ] Weekly career report generator

**Milestone:** All AI-powered features operational.

---

## Phase 5: Analytics + Polish + Deploy (Weeks 13–15)

### Week 13
- [ ] Analytics dashboard (charts, funnel, trends)
- [ ] Global opportunity map (Mapbox)
- [ ] Market intelligence page
- [ ] Trending skills engine
- [ ] Achievement system + unlock animations

### Week 14
- [ ] Networking tracker
- [ ] Internship alerts (notification rules)
- [ ] Background scraping workers (Railway)
- [ ] Opportunity sync cron
- [ ] Accessibility audit + fixes
- [ ] Performance optimization pass

### Week 15
- [ ] E2E tests (critical paths)
- [ ] Security audit
- [ ] Deploy to Vercel + Railway + Supabase
- [ ] Documentation finalization
- [ ] Production smoke test

**Milestone:** Production deployment, fully operational.

---

## Dependencies Graph

```
Phase 1 (Foundation)
  └── Phase 2 (Opportunities + Apps)
        ├── Phase 3 (Skills + Readiness)
        │     └── Phase 4 (AI Features)
        └── Phase 5 (Analytics + Deploy)
```

**Critical path:** Auth → Opportunities → Match Engine → Readiness → AI Coach

---

## Risk Register

| Risk | Impact | Mitigation |
|------|--------|------------|
| OpenAI API costs | Medium | Cache, batch, rate limit |
| Scraping reliability | High | Seed data + manual entry fallback |
| Scope overwhelm | High | Strict phase gates, MVP first |
| Mapbox costs | Low | Free tier sufficient for personal use |
| Supabase limits | Low | Free tier → Pro if needed |
