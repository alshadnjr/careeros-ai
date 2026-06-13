# CareerOS AI — Information Architecture

## Navigation Structure

### Primary Navigation (Sidebar)

```
🏠 Home (Dashboard / Mission Control)
🔍 Opportunities
   ├── All Opportunities
   ├── Saved
   ├── Closing Soon
   └── Search
🎯 Dream Companies
📋 Applications
🗺️ Global Map
📊 Readiness Center
🧠 Learning
   ├── Skill Tracker
   ├── Roadmaps
   ├── Learning Hub
   └── Projects
📄 Resume Hub
💬 AI Coach
🏢 Company Prep
🎤 Interview Prep
🤝 Networking
📈 Analytics
📰 Market Intelligence
🏆 Achievements
⚙️ Settings
```

### Mobile Bottom Navigation (5 items)

```
Home | Opportunities | Learn | Applications | More
```

"More" opens sheet with remaining nav items.

---

## Page Hierarchy

```
/                           → Dashboard (Mission Control)
/onboarding                 → First-time setup wizard

/opportunities              → Opportunity list + filters
/opportunities/[id]         → Opportunity detail
/opportunities/map          → Global map view
/opportunities/search       → Advanced search

/dream-companies            → Dream company list
/dream-companies/[slug]     → Company profile page

/applications               → Kanban + table view
/applications/[id]          → Application detail

/readiness                  → Readiness Center (flagship)
/readiness/[companySlug]    → Company-specific readiness

/learning                   → Learning overview
/learning/skills            → Skill tracker
/learning/skills/[slug]     → Individual skill detail
/learning/roadmaps          → Career roadmaps list
/learning/roadmaps/[id]     → Interactive roadmap view
/learning/hub               → Resource library
/learning/projects          → Project recommendations

/resume                     → Resume versions list
/resume/[id]                → Resume analysis detail
/resume/upload              → Upload flow

/coach                       → AI career coach chat
/coach/history              → Past conversations

/companies/[slug]/prep      → Company preparation hub
/interview-prep             → Interview prep suite
/interview-prep/[id]        → Mock interview session

/networking                 → Networking tracker

/analytics                  → Analytics dashboard
/market                     → Market intelligence
/achievements               → Achievement gallery

/reports                    → Weekly reports list
/reports/[id]               → Individual report

/settings                   → Profile, goals, alerts, theme
/notifications              → Notification center
```

---

## Content Types

| Entity | Parent | Children |
|--------|--------|----------|
| Opportunity | — | Skills, Company, Application |
| Company | — | Opportunities, Prep Content, Dream Status |
| Application | Opportunity | Stages, Notes, Documents, Interviews |
| Skill | — | Resources, Progress, Roadmap Stages |
| Roadmap | Career Role | Stages → Modules → Resources |
| Resume | — | Analysis Results, Versions |
| Report | — | Sections, Metrics, Recommendations |
| Achievement | — | Unlock Criteria, Badge |
| Notification | — | Type, Entity Reference |
| Network Contact | — | Interactions, Referral Status |

---

## Search Architecture

### Global Command Palette (⌘K)

- Opportunities (by company, role, skill)
- Companies
- Skills
- Applications
- Quick actions: "Upload resume", "Ask coach", "View readiness"

### Opportunity Search Filters

| Filter | Type |
|--------|------|
| Company | Multi-select autocomplete |
| Country | Multi-select |
| Skill | Multi-select tags |
| Domain | Single/multi select (16 domains) |
| Salary/Stipend | Range slider |
| Duration | 1/3/6/12 months, custom |
| Work Mode | Remote / Hybrid / Onsite |
| Visa Sponsorship | Boolean |
| Intl Student Friendly | Boolean |
| Opportunity Type | 9 types |
| Urgency | Green / Yellow / Red |
| Match % | Range slider |

---

## Dashboard Information Priority

**Zone 1 — Today (above fold)**
- Top 3 recommended actions
- Urgent deadlines (red/yellow)
- Readiness score ring

**Zone 2 — This Week**
- New matching opportunities
- Learning focus for the week
- Application pipeline summary

**Zone 3 — Trends**
- Readiness delta chart (7d)
- Skill growth sparklines
- Application funnel mini-chart

---

## Data Relationships (Conceptual)

```
User
 ├── Profile & Goals
 ├── Skills (with proficiency %)
 ├── Dream Companies (M:N)
 ├── Resumes (versions)
 ├── Applications → Opportunity
 ├── Roadmaps (active)
 ├── Achievements (unlocked)
 ├── Notifications
 ├── Network Contacts
 └── Coach Conversations

Company
 ├── Opportunities
 ├── Prep Content
 └── Hiring Process Metadata

Opportunity
 ├── Required Skills
 ├── Preferred Skills
 ├── Match Score (computed)
 └── Applications

Skill
 ├── Resources
 ├── User Progress
 └── Roadmap Stages
```

---

## URL Strategy

- Semantic slugs: `/dream-companies/google`, `/learning/skills/react`
- IDs for private entities: `/applications/clxyz123`
- Query params for filters: `/opportunities?country=US&domain=ai-ml`
- No hash routing — App Router only
