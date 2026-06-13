# CareerOS AI — API Architecture

**Style:** REST + Server Actions (Next.js App Router)  
**Version:** `/api/v1/`  
**Auth:** Session-based (Auth.js), all routes require authentication except health check

---

## Response Envelope

```typescript
// Success
{
  "data": T,
  "meta"?: { page, limit, total, hasMore },
  "error": null
}

// Error
{
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message",
    "details"?: FieldError[]
  }
}
```

---

## API Routes

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| GET/POST | `/api/auth/[...nextauth]` | Auth.js handlers |
| GET | `/api/v1/me` | Current user profile |
| PATCH | `/api/v1/me` | Update profile, goals |
| POST | `/api/v1/onboarding` | Complete onboarding |

### Opportunities
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/opportunities` | List with filters, pagination, sort |
| GET | `/api/v1/opportunities/:id` | Detail with match score |
| POST | `/api/v1/opportunities/:id/save` | Save opportunity |
| DELETE | `/api/v1/opportunities/:id/save` | Unsave |
| GET | `/api/v1/opportunities/recommended` | AI recommendations |
| GET | `/api/v1/opportunities/trending` | Trending opportunities |
| GET | `/api/v1/opportunities/closing-soon` | Urgency-filtered |
| GET | `/api/v1/opportunities/map` | Geo-aggregated data |
| POST | `/api/v1/opportunities/sync` | Trigger manual sync (admin) |

### Companies
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/companies` | List all companies |
| GET | `/api/v1/companies/:slug` | Company detail |
| GET | `/api/v1/companies/:slug/opportunities` | Company opportunities |
| GET | `/api/v1/companies/:slug/prep` | Prep hub content |
| GET | `/api/v1/companies/:slug/readiness` | Readiness breakdown |

### Dream Companies
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/dream-companies` | User's dream companies |
| POST | `/api/v1/dream-companies` | Add dream company |
| DELETE | `/api/v1/dream-companies/:id` | Remove |
| PATCH | `/api/v1/dream-companies/:id` | Update priority/notes |

### Applications
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/applications` | List (filter by stage) |
| POST | `/api/v1/applications` | Create from opportunity |
| GET | `/api/v1/applications/:id` | Detail |
| PATCH | `/api/v1/applications/:id` | Update stage, dates, notes |
| DELETE | `/api/v1/applications/:id` | Delete |
| POST | `/api/v1/applications/:id/notes` | Add note |
| GET | `/api/v1/applications/stats` | Funnel statistics |

### Skills
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/skills` | All skills |
| GET | `/api/v1/skills/:slug` | Skill detail + resources |
| GET | `/api/v1/skills/me` | User skill progress |
| PATCH | `/api/v1/skills/:slug/progress` | Update proficiency |
| GET | `/api/v1/skills/gap-analysis` | Gap vs target opportunity/company |
| GET | `/api/v1/skills/trending` | Market trending skills |

### Roadmaps
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/roadmaps` | List roadmaps |
| GET | `/api/v1/roadmaps/:id` | Roadmap with stages |
| POST | `/api/v1/roadmaps/generate` | AI generate skill roadmap |
| POST | `/api/v1/roadmaps/career/:role` | Generate career roadmap |
| POST | `/api/v1/roadmaps/:id/start` | Start tracking roadmap |
| PATCH | `/api/v1/roadmaps/:id/progress` | Update stage completion |

### Resume
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/resumes` | List versions |
| POST | `/api/v1/resumes/upload` | Upload resume file |
| GET | `/api/v1/resumes/:id` | Resume detail |
| POST | `/api/v1/resumes/:id/analyze` | Trigger AI analysis |
| GET | `/api/v1/resumes/:id/analysis` | Get analysis results |
| DELETE | `/api/v1/resumes/:id` | Delete resume |

### Readiness
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/readiness` | Overall readiness score |
| GET | `/api/v1/readiness/history` | Score over time |
| GET | `/api/v1/readiness/:companySlug` | Company-specific |
| POST | `/api/v1/readiness/recalculate` | Force recalculation |

### AI Coach
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/coach/conversations` | List conversations |
| POST | `/api/v1/coach/conversations` | New conversation |
| GET | `/api/v1/coach/conversations/:id` | Messages |
| POST | `/api/v1/coach/conversations/:id/messages` | Send message (streaming) |

### Interview Prep
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/v1/interview-prep/generate` | Generate question set |
| POST | `/api/v1/interview-prep/mock` | Start mock interview |
| POST | `/api/v1/interview-prep/mock/:id/evaluate` | Evaluate response |

### Projects
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/projects/recommended` | Based on skill gaps |
| POST | `/api/v1/projects/generate` | AI project builder |

### Reports
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/reports` | List weekly reports |
| GET | `/api/v1/reports/:id` | Report detail |
| POST | `/api/v1/reports/generate` | Manual trigger |

### Analytics & Market
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/analytics/dashboard` | Dashboard metrics |
| GET | `/api/v1/analytics/funnel` | Application funnel |
| GET | `/api/v1/analytics/skills` | Skill growth data |
| GET | `/api/v1/market/trends` | Market intelligence |
| GET | `/api/v1/market/salaries` | Salary trends |

### Networking
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/networking` | List contacts |
| POST | `/api/v1/networking` | Add contact |
| PATCH | `/api/v1/networking/:id` | Update |
| DELETE | `/api/v1/networking/:id` | Delete |

### Achievements
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/achievements` | All achievements + user progress |
| POST | `/api/v1/achievements/check` | Check & unlock new |

### Notifications
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/v1/notifications` | List (unread first) |
| PATCH | `/api/v1/notifications/:id/read` | Mark read |
| POST | `/api/v1/notifications/read-all` | Mark all read |

### System
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/cron/sync-opportunities` | Cron: scrape/sync |
| POST | `/api/cron/weekly-report` | Cron: generate report |
| POST | `/api/cron/recalculate-scores` | Cron: readiness/match |

---

## Background Jobs (Railway Worker)

| Job | Schedule | Description |
|-----|----------|-------------|
| `syncOpportunities` | Every 6 hours | Fetch from all active sources |
| `calculateUrgency` | Every 1 hour | Update urgency levels |
| `recalculateMatchScores` | Every 12 hours | Refresh match/readiness |
| `generateWeeklyReport` | Sunday 9 AM | Create weekly report |
| `checkAchievements` | Daily | Evaluate unlock criteria |
| `sendNotifications` | Every 30 min | Process notification queue |
| `updateTrendingSkills` | Daily | Recalculate trending data |

---

## Rate Limiting

| Route Group | Limit |
|-------------|-------|
| Auth | 10 req/min |
| Read APIs | 100 req/min |
| AI endpoints | 20 req/min |
| Upload | 5 req/min |
| Cron | IP whitelist only |

---

## Security Middleware Stack

```
Request → Rate Limiter → Auth Check → Input Validation (Zod) → Handler → Response
```

- CSRF: SameSite cookies + origin validation
- XSS: React escaping + CSP headers
- SQL Injection: Prisma parameterized queries only
- File upload: Type validation, size limit (5MB), virus scan optional
