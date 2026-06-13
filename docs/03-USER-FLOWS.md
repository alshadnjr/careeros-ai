# CareerOS AI — User Flows

## Flow 1: First-Time Onboarding

```
Landing → Sign in (Google/GitHub) → Welcome Screen
  → Set Career Goals (roles, regions, dream companies)
  → Upload Resume (optional, skippable)
  → Import Skills (self-assess or parse from resume)
  → Dashboard (personalized "Today" view)
```

**Acceptance:** User reaches dashboard in < 3 minutes with at least 1 dream company selected.

---

## Flow 2: Daily Morning Check-In

```
Open App → Dashboard loads
  → "Today" panel shows:
      1. Top 3 opportunities to apply (with urgency)
      2. 1 skill to study today
      3. Upcoming deadlines (next 7 days)
      4. Readiness score delta since last week
  → User clicks opportunity → Detail page → Apply / Save / Dismiss
```

---

## Flow 3: Discover & Apply to Opportunity

```
Opportunities → Advanced Search (filters)
  → Results list (match %, urgency badge)
  → Opportunity Detail
      → Match breakdown
      → Missing skills (with "Learn" CTA)
      → Readiness score for this role
  → Actions: Save | Apply (opens link) | Track Application
  → If Track: Application created at "Interested" stage
  → Move to "Applied" when confirmed
```

---

## Flow 4: Skill Gap → Learning Roadmap

```
Opportunity Detail → "Missing: React, TypeScript, SQL"
  → Click "Generate Roadmap"
  → AI generates 10-stage path
  → Interactive roadmap tree (Duolingo-style)
  → User marks stages complete
  → Skill tracker updates (React 0% → 15%)
  → Readiness score recalculates
```

---

## Flow 5: Dream Company Deep Dive

```
Dream Companies → Select "Google"
  → Company Profile Page
      → Open roles list
      → Required skills heatmap
      → Readiness: 64/100
      → Missing: Advanced DSA, System Design
      → Hiring process timeline
      → Recommended 8-month roadmap
      → Company prep hub link
  → Set alert: "Notify when new Google SWE intern opens"
```

---

## Flow 6: Resume Analysis

```
Resume Hub → Upload / Select version (Software Resume)
  → AI analyzes (30s loading with skeleton)
  → Results:
      → ATS Score: 72/100
      → Missing keywords for target role
      → Formatting issues
      → Company-specific tips (Google vs Stripe)
  → "Apply suggestions" → generates improved bullet points
  → Save as new version
```

---

## Flow 7: Application Pipeline Management

```
Applications → Kanban Board
  → Drag card: Applied → OA
  → Card detail:
      → OA date, platform (HackerRank), result
      → Interview dates
      → Recruiter contact
      → Notes + documents
      → Follow-up reminder (set date)
  → Filter by company, stage, urgency
```

---

## Flow 8: AI Career Coach

```
Coach (chat) → "Can I get a Google internship in 8 months?"
  → AI reads: skills, readiness, applications, roadmaps
  → Structured response:
      → Honest assessment (likely / stretch / unlikely)
      → Gap analysis
      → 8-month week-by-week plan
      → Recommended focus areas
  → User: "What should I learn next?"
  → AI recommends based on highest-impact missing skill
```

---

## Flow 9: Weekly Career Report

```
Sunday 9 AM (scheduled) → Report generated
  → Notification: "Your Week 24 Report is ready"
  → Report page:
      → Skills learned this week
      → Applications submitted (3)
      → Interviews received (1)
      → Readiness change (+4)
      → Top 5 recommended actions for next week
  → Archive of past reports
```

---

## Flow 10: Interview Preparation

```
Company Prep Hub → "Morgan Stanley"
  → Hiring process overview
  → OA pattern (HackerRank, 90 min)
  → Interview structure (2 technical + 1 behavioral)
  → AI generates:
      → 10 technical questions (finance + coding)
      → 5 behavioral (STAR format)
      → 1 mock interview session
  → User completes mock → AI scores response
```

---

## Flow 11: Global Map Exploration

```
Map → World view with heat dots
  → Click Japan → 47 opportunities
  → Filter: Robotics domain
  → List updates → Save interesting ones
```

---

## Flow 12: Achievement Unlock

```
User completes 50th LeetCode problem (manual log or integration)
  → Toast animation: "🏆 50 LeetCode Problems"
  → Achievement added to profile
  → Dashboard shows badge
```

---

## Critical Path Summary

```
Onboard → Set Goals → Dashboard
    ↓
Discover Opportunities → Match Analysis → Apply + Track
    ↓
Skill Gaps → Learning Roadmap → Complete Stages
    ↓
Readiness Improves → Dream Company Score Up
    ↓
Interview Prep → Offer 🎉
```
