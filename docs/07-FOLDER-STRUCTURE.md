# CareerOS AI — Folder Structure

```
careeros-ai/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx                    # Sidebar + header shell
│   │   ├── page.tsx                      # Mission Control dashboard
│   │   ├── opportunities/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   ├── map/page.tsx
│   │   │   └── loading.tsx
│   │   ├── dream-companies/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── applications/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── readiness/
│   │   │   ├── page.tsx
│   │   │   └── [companySlug]/page.tsx
│   │   ├── learning/
│   │   │   ├── page.tsx
│   │   │   ├── skills/page.tsx
│   │   │   ├── skills/[slug]/page.tsx
│   │   │   ├── roadmaps/page.tsx
│   │   │   ├── roadmaps/[id]/page.tsx
│   │   │   ├── hub/page.tsx
│   │   │   └── projects/page.tsx
│   │   ├── resume/
│   │   │   ├── page.tsx
│   │   │   ├── upload/page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── coach/page.tsx
│   │   ├── companies/[slug]/prep/page.tsx
│   │   ├── interview-prep/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── networking/page.tsx
│   │   ├── analytics/page.tsx
│   │   ├── market/page.tsx
│   │   ├── achievements/page.tsx
│   │   ├── reports/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── notifications/page.tsx
│   │   └── settings/page.tsx
│   ├── onboarding/page.tsx
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts
│   │   ├── health/route.ts
│   │   ├── cron/
│   │   │   ├── sync-opportunities/route.ts
│   │   │   ├── weekly-report/route.ts
│   │   │   └── recalculate-scores/route.ts
│   │   └── v1/
│   │       ├── me/route.ts
│   │       ├── opportunities/route.ts
│   │       ├── applications/route.ts
│   │       ├── skills/route.ts
│   │       ├── roadmaps/route.ts
│   │       ├── resumes/route.ts
│   │       ├── readiness/route.ts
│   │       ├── coach/route.ts
│   │       └── ... (per API doc)
│   ├── layout.tsx                        # Root layout
│   ├── globals.css                       # Design tokens
│   ├── error.tsx
│   ├── not-found.tsx
│   └── loading.tsx
│
├── components/
│   ├── ui/                               # shadcn/ui primitives
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   ├── mobile-nav.tsx
│   │   ├── command-palette.tsx
│   │   └── theme-toggle.tsx
│   ├── dashboard/
│   │   ├── today-panel.tsx
│   │   ├── urgency-cards.tsx
│   │   ├── readiness-ring.tsx
│   │   └── weekly-summary.tsx
│   ├── opportunities/
│   │   ├── opportunity-card.tsx
│   │   ├── opportunity-filters.tsx
│   │   ├── opportunity-detail.tsx
│   │   ├── urgency-badge.tsx
│   │   └── global-map.tsx
│   ├── applications/
│   │   ├── kanban-board.tsx
│   │   ├── application-card.tsx
│   │   └── pipeline-stats.tsx
│   ├── learning/
│   │   ├── skill-progress-bar.tsx
│   │   ├── roadmap-tree.tsx
│   │   ├── stage-card.tsx
│   │   └── resource-list.tsx
│   ├── readiness/
│   │   ├── readiness-meter.tsx
│   │   ├── skill-heatmap.tsx
│   │   └── gap-analysis.tsx
│   ├── resume/
│   │   ├── resume-uploader.tsx
│   │   └── analysis-results.tsx
│   ├── coach/
│   │   ├── chat-interface.tsx
│   │   └── message-bubble.tsx
│   ├── analytics/
│   │   ├── funnel-chart.tsx
│   │   ├── skill-growth-chart.tsx
│   │   └── trend-card.tsx
│   └── shared/
│       ├── empty-state.tsx
│       ├── skeleton-loader.tsx
│       ├── page-header.tsx
│       ├── stat-card.tsx
│       └── animated-counter.tsx
│
├── lib/
│   ├── auth/
│   │   ├── config.ts
│   │   └── session.ts
│   ├── db/
│   │   └── prisma.ts
│   ├── api/
│   │   ├── client.ts
│   │   ├── errors.ts
│   │   └── response.ts
│   ├── ai/
│   │   ├── openai.ts
│   │   ├── prompts/
│   │   │   ├── career-coach.ts
│   │   │   ├── resume-analyzer.ts
│   │   │   ├── roadmap-generator.ts
│   │   │   ├── interview-prep.ts
│   │   │   └── project-builder.ts
│   │   └── schemas.ts
│   ├── services/
│   │   ├── opportunity.service.ts
│   │   ├── match.service.ts
│   │   ├── readiness.service.ts
│   │   ├── skill.service.ts
│   │   ├── roadmap.service.ts
│   │   ├── resume.service.ts
│   │   ├── application.service.ts
│   │   ├── notification.service.ts
│   │   ├── achievement.service.ts
│   │   └── report.service.ts
│   ├── scrapers/
│   │   ├── base.scraper.ts
│   │   ├── greenhouse.scraper.ts
│   │   ├── lever.scraper.ts
│   │   └── manual.seed.ts
│   ├── validations/
│   │   ├── opportunity.ts
│   │   ├── application.ts
│   │   ├── skill.ts
│   │   └── user.ts
│   ├── utils/
│   │   ├── cn.ts
│   │   ├── date.ts
│   │   ├── urgency.ts
│   │   └── format.ts
│   └── constants/
│       ├── companies.ts
│       ├── domains.ts
│       ├── skills.ts
│       └── achievements.ts
│
├── hooks/
│   ├── use-opportunities.ts
│   ├── use-applications.ts
│   ├── use-readiness.ts
│   ├── use-skills.ts
│   └── use-coach.ts
│
├── stores/
│   ├── ui-store.ts
│   └── filter-store.ts
│
├── types/
│   ├── api.ts
│   ├── opportunity.ts
│   ├── application.ts
│   └── readiness.ts
│
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
│
├── workers/
│   ├── index.ts
│   ├── jobs/
│   │   ├── sync-opportunities.ts
│   │   ├── weekly-report.ts
│   │   └── recalculate-scores.ts
│   └── scheduler.ts
│
├── public/
│   ├── logos/                            # Company logos
│   └── icons/
│
├── docs/                                 # Planning documents
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .env.example
├── middleware.ts
├── next.config.ts
├── tailwind.config.ts
├── components.json                       # shadcn config
├── package.json
├── tsconfig.json
└── README.md
```
