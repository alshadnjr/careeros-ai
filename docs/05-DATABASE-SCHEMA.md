# CareerOS AI — Database Schema

**Database:** PostgreSQL (Supabase)  
**ORM:** Prisma  
**Design principles:** Normalized core entities, JSON for flexible metadata, computed scores cached with TTL

---

## Entity Relationship Overview

```
User ──┬── UserSkill ── Skill
       ├── DreamCompany ── Company
       ├── Resume
       ├── Application ── Opportunity ── Company
       ├── UserRoadmap ── Roadmap ── RoadmapStage
       ├── Achievement (M:N via UserAchievement)
       ├── Notification
       ├── NetworkContact
       ├── CoachConversation ── CoachMessage
       ├── WeeklyReport
       └── UserGoal

Opportunity ── OpportunitySkill ── Skill
Company ── CompanyPrep
Skill ── LearningResource
```

---

## Enums

```prisma
enum WorkMode { REMOTE HYBRID ONSITE }
enum OpportunityType {
  INTERNSHIP GRADUATE_PROGRAM FELLOWSHIP RESEARCH
  AMBASSADOR HACKATHON COMPETITION SCHOLARSHIP OPEN_SOURCE
}
enum ApplicationStage {
  INTERESTED APPLIED RESUME_SCREENING OA
  TECHNICAL_INTERVIEW HR_INTERVIEW FINAL_ROUND OFFER REJECTED
}
enum UrgencyLevel { GREEN YELLOW RED }
enum Domain {
  SOFTWARE_ENGINEERING AI_ML DATA_SCIENCE DATA_ENGINEERING
  ROBOTICS MECHATRONICS EMBEDDED ELECTRONICS SEMICONDUCTOR
  AEROSPACE FINANCE QUANT_FINANCE CONSULTING PRODUCT_MANAGEMENT
  CYBERSECURITY CLOUD_COMPUTING
}
enum ResumeType { SOFTWARE AI ROBOTICS FINANCE MECHATRONICS GENERAL }
enum RoadmapType { SKILL CAREER PROJECT }
enum CareerRole {
  SOFTWARE_ENGINEER AI_ENGINEER ML_ENGINEER DATA_SCIENTIST
  DATA_ENGINEER ROBOTICS_ENGINEER MECHATRONICS_ENGINEER
  EMBEDDED_ENGINEER ELECTRONICS_ENGINEER PRODUCT_MANAGER
  QUANT_ANALYST CYBERSECURITY_ENGINEER CLOUD_ENGINEER
}
enum SkillImportance { CRITICAL HIGH MEDIUM LOW }
enum SkillDifficulty { BEGINNER INTERMEDIATE ADVANCED EXPERT }
enum NotificationType {
  NEW_OPPORTUNITY CLOSING_SOON DEADLINE MATCHING_SKILL
  DREAM_COMPANY_OPENING WEEKLY_REPORT ACHIEVEMENT
}
enum NetworkContactType { RECRUITER EMPLOYEE REFERRAL ALUMNI }
enum ReferralStatus { REQUESTED PENDING ACCEPTED DECLINED }
enum ResourceType {
  DOCUMENTATION BOOK COURSE CERTIFICATION YOUTUBE
  PRACTICE_PLATFORM PROJECT IDEA
}
enum CompanyTier { BIG_TECH FINANCE BIG4 ROBOTICS AEROSPACE
  SEMICONDUCTOR JAPANESE AUSTRALIAN EUROPEAN OTHER }
```

---

## Core Tables

### User & Auth

| Table | Key Fields |
|-------|------------|
| User | id, email, name, image, careerGoals (JSON), targetRoles[], targetRegions[], onboardingComplete |
| Account | Auth.js OAuth accounts |
| Session | Auth.js sessions |

### Companies

| Table | Key Fields |
|-------|------------|
| Company | id, name, slug, logo, tier, country, website, description, hiringProcess (JSON), interviewStages (JSON), oaPattern, tags[] |
| CompanyPrep | companyId, hiringProcess, oaPattern, interviewStructure, faqs (JSON), candidateExperiences (JSON), prepStrategy |
| DreamCompany | userId, companyId, priority, targetRole, notes |

### Opportunities

| Table | Key Fields |
|-------|------------|
| Opportunity | id, companyId, title, slug, type, domain, country, location, workMode, duration, salaryMin, salaryMax, stipend, currency, eligibility, visaSponsorship, intlStudentFriendly, deadline, applicationUrl, description, source, sourceUrl, isActive, urgencyLevel, priorityScore, matchScore, readinessScore, createdAt, updatedAt |
| OpportunitySkill | opportunityId, skillId, isRequired, importance |
| SavedOpportunity | userId, opportunityId |
| OpportunitySource | id, name, url, type (API/RSS/SCRAPE/MANUAL), lastSyncedAt, isActive |

### Skills & Learning

| Table | Key Fields |
|-------|------------|
| Skill | id, name, slug, category, description, difficulty, demandScore, trending |
| UserSkill | userId, skillId, proficiency (0-100), hoursInvested, lastPracticed, streak |
| LearningResource | skillId, type, title, url, description, isFree, rating |
| Roadmap | id, type, title, slug, careerRole?, skillId?, description, estimatedWeeks |
| RoadmapStage | roadmapId, order, title, description, whyItMatters, estimatedDays, resources (JSON), miniProjects (JSON), majorProjects (JSON), assessments (JSON) |
| UserRoadmap | userId, roadmapId, currentStageId, progress (0-100), startedAt, completedAt |
| UserRoadmapProgress | userId, stageId, status, completedAt, notes |

### Applications

| Table | Key Fields |
|-------|------------|
| Application | id, userId, opportunityId, stage, appliedAt, oaDate, oaResult, oaPlatform, interviewDates (JSON), recruiterName, recruiterEmail, recruiterLinkedIn, notes, documentsSubmitted (JSON), followUpDates (JSON), finalOutcome, priority |
| ApplicationNote | applicationId, content, createdAt |
| ApplicationEvent | applicationId, type, description, date |

### Resume

| Table | Key Fields |
|-------|------------|
| Resume | id, userId, name, type, fileUrl, fileName, isPrimary, uploadedAt |
| ResumeAnalysis | resumeId, atsScore, missingKeywords[], feedback (JSON), formattingIssues (JSON), suggestions (JSON), companyRecommendations (JSON), analyzedAt |

### AI & Coaching

| Table | Key Fields |
|-------|------------|
| CoachConversation | id, userId, title, createdAt, updatedAt |
| CoachMessage | conversationId, role (user/assistant), content, metadata (JSON) |
| WeeklyReport | id, userId, weekNumber, year, skillsLearned (JSON), applicationsSubmitted, interviewsReceived, readinessChange, recommendations (JSON), generatedAt |
| AIRecommendation | userId, entityType, entityId, matchScore, reasoning, missingSkills (JSON), prepSuggestions (JSON), createdAt |

### Readiness & Analytics

| Table | Key Fields |
|-------|------------|
| ReadinessSnapshot | userId, overallScore, companyId?, breakdown (JSON: skills, projects, resume, dsa, experience, certs), recordedAt |
| MarketTrend | id, metric, value, region, domain, period, data (JSON) |
| TrendingSkill | skillId, demandRank, growthRate, period |

### Achievements & Networking

| Table | Key Fields |
|-------|------------|
| Achievement | id, slug, title, description, icon, criteria (JSON), category |
| UserAchievement | userId, achievementId, unlockedAt |
| NetworkContact | userId, name, company, role, type, email, linkedIn, referralStatus, notes, lastContactedAt |
| Notification | userId, type, title, message, entityType, entityId, isRead, createdAt |

---

## Indexes

```sql
-- Opportunities (heavy query table)
CREATE INDEX idx_opp_deadline ON opportunities(deadline) WHERE is_active = true;
CREATE INDEX idx_opp_company ON opportunities(company_id);
CREATE INDEX idx_opp_domain ON opportunities(domain);
CREATE INDEX idx_opp_country ON opportunities(country);
CREATE INDEX idx_opp_urgency ON opportunities(urgency_level, priority_score DESC);
CREATE INDEX idx_opp_type ON opportunities(type);

-- Applications
CREATE INDEX idx_app_user_stage ON applications(user_id, stage);
CREATE INDEX idx_app_opportunity ON applications(opportunity_id);

-- Skills
CREATE INDEX idx_user_skill ON user_skills(user_id, skill_id);
CREATE INDEX idx_opp_skill ON opportunity_skills(opportunity_id, skill_id);

-- Full-text search
CREATE INDEX idx_opp_search ON opportunities USING gin(to_tsvector('english', title || ' ' || COALESCE(description, '')));

-- Notifications
CREATE INDEX idx_notif_user_unread ON notifications(user_id, is_read, created_at DESC);
```

---

## Computed Fields (Application Layer)

| Field | Formula |
|-------|---------|
| matchScore | Weighted overlap(userSkills, requiredSkills) × importance weights |
| readinessScore | 0.30×skills + 0.20×projects + 0.15×resume + 0.20×dsa + 0.10×experience + 0.05×certs |
| urgencyLevel | GREEN: >14d, YELLOW: 3-14d, RED: <3d |
| priorityScore | urgencyWeight × matchScore × dreamCompanyBoost |
| trending | Opportunities with high save/apply rate in 7d window |

---

## Backup Strategy

- Supabase automated daily backups (7-day retention)
- Weekly `pg_dump` to encrypted storage
- Prisma migrations version-controlled in git
