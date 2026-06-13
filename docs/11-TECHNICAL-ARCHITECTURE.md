# CareerOS AI — Technical Architecture

## System Architecture Diagram

```mermaid
flowchart TB
    subgraph Client["Client (Browser)"]
        UI[Next.js 15 App Router]
        RSC[React Server Components]
        CC[Client Components]
        TQ[TanStack Query]
        ZS[Zustand]
    end

    subgraph Vercel["Vercel (Frontend + API)"]
        MW[Middleware: Auth + Rate Limit]
        API[API Routes /api/v1/*]
        SA[Server Actions]
        AUTH[Auth.js v5]
        CRON[Vercel Cron Triggers]
    end

    subgraph Railway["Railway (Background Workers)"]
        WORKER[Node.js Worker Process]
        BULL[BullMQ Job Queue]
        SCRAPER[Opportunity Scrapers]
    end

    subgraph Supabase["Supabase"]
        PG[(PostgreSQL)]
        STORAGE[File Storage]
    end

    subgraph External["External Services"]
        OPENAI[OpenAI GPT-4o]
        GOOGLE[Google OAuth]
        GITHUB[GitHub OAuth]
        MAPBOX[Mapbox GL JS]
        SENTRY[Sentry]
    end

    UI --> MW
    MW --> AUTH
    MW --> API
    MW --> SA
    API --> PG
    SA --> PG
    API --> OPENAI
    API --> STORAGE
    CRON --> API
    WORKER --> BULL
    BULL --> SCRAPER
    SCRAPER --> PG
    WORKER --> OPENAI
    AUTH --> GOOGLE
    AUTH --> GITHUB
    CC --> TQ
    TQ --> API
    CC --> MAPBOX
    API --> SENTRY
```

---

## Data Flow: Opportunity Discovery

```mermaid
sequenceDiagram
    participant Cron as Vercel Cron
    participant API as API Route
    participant Worker as Railway Worker
    participant Scraper as Scrapers
    participant DB as PostgreSQL
    participant Match as Match Engine

    Cron->>API: POST /api/cron/sync-opportunities
    API->>Worker: Enqueue sync job
    Worker->>Scraper: Fetch from sources
    Scraper-->>Worker: Raw opportunities
    Worker->>DB: Upsert opportunities
    Worker->>Match: Recalculate scores
    Match->>DB: Update match/urgency/priority
    Worker->>DB: Create notifications
```

---

## Data Flow: AI Career Coach

```mermaid
sequenceDiagram
    participant User as User
    participant UI as Chat UI
    participant API as /api/v1/coach
    participant Ctx as Context Builder
    participant DB as PostgreSQL
    participant AI as OpenAI

    User->>UI: Send message
    UI->>API: POST /conversations/:id/messages
    API->>Ctx: Build context
    Ctx->>DB: Fetch skills, readiness, apps
    Ctx-->>API: Context payload
    API->>AI: Stream completion
    AI-->>API: Token stream
    API-->>UI: SSE stream
    API->>DB: Save message
```

---

## Authentication Flow

```mermaid
sequenceDiagram
    participant User as User
    participant App as Next.js
    participant Auth as Auth.js
    participant Provider as Google/GitHub
    participant DB as PostgreSQL

    User->>App: Click Sign In
    App->>Auth: Redirect to provider
    Auth->>Provider: OAuth flow
    Provider-->>Auth: Access token + profile
    Auth->>DB: Upsert User + Account
    Auth-->>App: Session cookie (httpOnly)
    App-->>User: Redirect to dashboard
```

---

## Deployment Architecture

| Service | Platform | Purpose |
|---------|----------|---------|
| Next.js App | Vercel | Frontend + API routes |
| PostgreSQL | Supabase | Primary database |
| File Storage | Supabase Storage | Resume uploads |
| Background Jobs | Railway | Scrapers, reports, score calc |
| Redis (optional) | Upstash | Job queue, rate limiting |
| DNS | Cloudflare | Domain + CDN |
| Monitoring | Sentry | Error tracking |
| Cron | Vercel Cron | Trigger scheduled jobs |

---

## Environment Variables

```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# Database (Supabase)
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...

# Auth
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

# AI
OPENAI_API_KEY=

# Storage (Supabase)
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# Map
NEXT_PUBLIC_MAPBOX_TOKEN=

# Cron security
CRON_SECRET=

# Optional
SENTRY_DSN=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

---

## Performance Strategy

| Technique | Application |
|-----------|-------------|
| React Server Components | Dashboard data fetching |
| TanStack Query caching | Client-side data with staleTime |
| Prisma connection pooling | Supabase pooler URL |
| Pagination | All list endpoints (cursor-based) |
| Lazy loading | Charts, map, heavy components |
| Image optimization | next/image for company logos |
| Edge middleware | Auth check at edge |
| Score caching | Readiness/match cached 12h, invalidated on skill change |

---

## Error Handling Strategy

```typescript
// Standardized error hierarchy
AppError → ValidationError | NotFoundError | UnauthorizedError | AIError | ScraperError

// API: always return envelope with error code
// UI: error boundaries per route segment
// AI: graceful fallback with "try again" + cached last result
// Scrapers: log failure, continue with other sources, badge "last synced X ago"
```
