# CareerOS AI — Feature Breakdown

## Feature Matrix

| # | Feature | Priority | Complexity | Phase |
|---|---------|----------|------------|-------|
| F01 | Authentication (Google + GitHub) | P0 | Medium | 1 |
| F02 | Onboarding wizard | P0 | Medium | 1 |
| F03 | Design system + layout shell | P0 | High | 1 |
| F04 | Mission Control dashboard | P0 | High | 2 |
| F05 | Opportunity list + filters | P0 | High | 2 |
| F06 | Opportunity detail page | P0 | Medium | 2 |
| F07 | Advanced search | P0 | Medium | 2 |
| F08 | Urgency / closing risk system | P0 | Low | 2 |
| F09 | Save opportunities | P0 | Low | 2 |
| F10 | Application tracker (Kanban) | P0 | High | 2 |
| F11 | Application detail + notes | P0 | Medium | 2 |
| F12 | Dream company tracker | P0 | Medium | 2 |
| F13 | Dream company profile page | P0 | High | 2 |
| F14 | Company database (seeded) | P0 | Medium | 1 |
| F15 | Opportunity seed data | P0 | Medium | 2 |
| F16 | Personal skill tracker | P0 | Medium | 3 |
| F17 | Skill gap analysis | P0 | Medium | 3 |
| F18 | Learning hub (resources) | P1 | Medium | 3 |
| F19 | Learning roadmap engine | P0 | High | 3 |
| F20 | Interactive roadmap visualization | P0 | High | 3 |
| F21 | Career roadmap generator (13 roles) | P1 | High | 3 |
| F22 | Readiness score calculator | P0 | High | 3 |
| F23 | Readiness Center page | P0 | High | 3 |
| F24 | Match engine | P0 | High | 3 |
| F25 | Resume upload + storage | P0 | Medium | 4 |
| F26 | AI resume analyzer | P0 | High | 4 |
| F27 | Multi-resume versions | P1 | Low | 4 |
| F28 | AI career coach (chat) | P0 | High | 4 |
| F29 | AI opportunity recommendations | P0 | High | 4 |
| F30 | Project recommendation engine | P1 | Medium | 4 |
| F31 | Auto project builder | P1 | High | 4 |
| F32 | Interview prep suite | P1 | High | 4 |
| F33 | Company preparation hub | P1 | Medium | 4 |
| F34 | Weekly career report | P1 | High | 4 |
| F35 | Achievement system | P2 | Medium | 5 |
| F36 | Analytics dashboard | P1 | High | 5 |
| F37 | Global opportunity map | P1 | High | 5 |
| F38 | Market intelligence | P2 | Medium | 5 |
| F39 | Trending skills engine | P2 | Medium | 5 |
| F40 | Networking tracker | P2 | Low | 5 |
| F41 | Notification system | P1 | Medium | 5 |
| F42 | Internship alerts | P1 | Medium | 5 |
| F43 | Opportunity scraping (background) | P1 | High | 5 |
| F44 | Command palette (⌘K) | P1 | Medium | 2 |
| F45 | Dark/light mode | P0 | Low | 1 |
| F46 | Mobile responsive layout | P0 | Medium | 2 |
| F47 | Empty/loading/error states | P0 | Medium | 2 |
| F48 | Accessibility compliance | P1 | Medium | 5 |

---

## Feature Specifications (Key Features)

### F04: Mission Control Dashboard

**Inputs:** User skills, applications, opportunities, readiness, deadlines  
**Outputs:** Today panel, urgency list, recommended opps, skill progress, funnel  
**Logic:** Priority algorithm ranks today's actions by urgency × match × dream boost

### F08: Urgency System

```
daysRemaining = deadline - today
if daysRemaining < 3  → RED
if daysRemaining < 14 → YELLOW
else                  → GREEN

priorityScore = (urgencyWeight × 0.4) + (matchScore × 0.4) + (dreamBoost × 0.2)
```

### F22: Readiness Score

```
overall = (
  skillsScore × 0.30 +
  projectsScore × 0.20 +
  resumeScore × 0.15 +
  dsaScore × 0.20 +
  experienceScore × 0.10 +
  certificationsScore × 0.05
)
```

### F24: Match Engine

```
requiredSkills = opportunity.requiredSkills
userSkills = user.skills with proficiency

for each requiredSkill:
  if user has skill: score += proficiency × importanceWeight
  else: missingSkills.add(skill)

matchScore = (earnedPoints / totalPossiblePoints) × 100
```

### F19: Learning Roadmap Engine

**Trigger:** User clicks "Generate Roadmap" for missing skills  
**AI Prompt:** Structured output with 10 stages, each containing resources, projects, assessments  
**Storage:** Roadmap + RoadmapStage tables  
**UI:** Interactive tree with progress tracking

### F28: AI Career Coach

**Context injection:** User profile, skills, readiness, recent applications, active roadmaps  
**Model:** GPT-4o with streaming  
**Memory:** Conversation history per thread  
**Guardrails:** Career-focused only, structured action items in responses
