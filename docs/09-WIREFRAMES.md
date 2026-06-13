# CareerOS AI — Wireframes

ASCII wireframes for key screens. Implementation follows design system tokens.

---

## 1. Dashboard — Mission Control

```
┌─────────────────────────────────────────────────────────────────────┐
│ [≡] CareerOS AI          🔍 Search...          [🔔] [🌙] [Avatar] │
├────────┬────────────────────────────────────────────────────────────┤
│        │  Good morning, Alex                    Week 24 Report →   │
│ 🏠 Home│  ┌─────────────────────────────────────────────────────┐  │
│ 🔍 Opps│  │ TODAY — What should I do?                           │  │
│ 🎯 Dream│  │ ┌──────────┐ ┌──────────┐ ┌──────────┐           │  │
│ 📋 Apps│  │ │ Apply to  │ │ Study    │ │ Follow up│           │  │
│ 🗺️ Map │  │ │ Google   │ │ React    │ │ MS OA    │           │  │
│ 📊 Ready│  │ │ SWE 🔴   │ │ Ch.5     │ │ reminder │           │  │
│ 🧠 Learn│  │ └──────────┘ └──────────┘ └──────────┘           │  │
│ 📄 Resume│  └─────────────────────────────────────────────────────┘  │
│ 💬 Coach│  ┌──────────────┐  ┌──────────────────────────────────┐  │
│ 📈 Analytics│  │ READINESS   │  │ URGENT DEADLINES                 │  │
│ 🏆 Achieve│  │    ╭───╮    │  │ 🔴 Google SWE Intern    2 days  │  │
│ ⚙️ Settings│  │   │ 64 │    │  │ 🟡 Stripe Eng Prog      8 days  │  │
│        │  │    ╰───╯    │  │ 🟢 NVIDIA Research      21 days │  │
│        │  │  Overall    │  └──────────────────────────────────┘  │
│        │  └──────────────┘                                          │
│        │  ┌─────────────────────────────────────────────────────┐  │
│        │  │ RECOMMENDED OPPORTUNITIES          View All →       │  │
│        │  │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐       │  │
│        │  │ │ OpenAI │ │Atlass. │ │SpaceX  │ │Toyota  │       │  │
│        │  │ │ 87% ⬤  │ │ 72% ⬤  │ │ 45% ⬤  │ │ 61% ⬤  │       │  │
│        │  │ └────────┘ └────────┘ └────────┘ └────────┘       │  │
│        │  └─────────────────────────────────────────────────────┘  │
│        │  ┌────────────────────┐ ┌────────────────────────────┐  │
│        │  │ SKILL PROGRESS     │ │ APPLICATION FUNNEL         │  │
│        │  │ React    ████░ 70% │ │ Applied ████████░░ 12      │  │
│        │  │ DSA      ███░░ 60% │ │ OA      ████░░░░░░  4      │  │
│        │  │ TS       ██░░░ 40% │ │ Interview ██░░░░░░  2      │  │
│        │  └────────────────────┘ └────────────────────────────┘  │
└────────┴────────────────────────────────────────────────────────────┘
```

---

## 2. Opportunities List

```
┌─────────────────────────────────────────────────────────────────────┐
│ Opportunities                                    [+ Manual Add]     │
├─────────────────────────────────────────────────────────────────────┤
│ [All] [New] [Trending] [Closing Soon] [Saved] [Applied]            │
├─────────────────────────────────────────────────────────────────────┤
│ Filters: Company ▾  Country ▾  Domain ▾  Skills ▾  More ▾  [Search]│
├─────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ 🔴 │ Google — SWE Intern 2026    │ USA │ Remote │ 87% │ 2d left│ │
│ ├─────────────────────────────────────────────────────────────────┤ │
│ │ 🟡 │ Stripe — Eng Intern         │ USA │ Hybrid │ 72% │ 8d left│ │
│ ├─────────────────────────────────────────────────────────────────┤ │
│ │ 🟢 │ Toyota — Robotics Intern    │ JP  │ Onsite │ 61% │ 21d    │ │
│ ├─────────────────────────────────────────────────────────────────┤ │
│ │ 🟢 │ Atlassian — Grad Prog       │ AU  │ Hybrid │ 78% │ 30d    │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                        ← 1  2  3  ...  12 →                        │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 3. Opportunity Detail

```
┌─────────────────────────────────────────────────────────────────────┐
│ ← Back    Google — Software Engineering Intern Summer 2026       │
├─────────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────┐  ┌──────────────────────────────┐  │
│ │ MATCH SCORE                │  │ ACTIONS                      │  │
│ │      ╭──────╮              │  │ [Apply Now ↗]                │  │
│ │     │  87%  │              │  │ [Save ☆]  [Track Application]│  │
│ │      ╰──────╯              │  │ [Generate Roadmap]           │  │
│ │ Readiness: 64/100          │  └──────────────────────────────┘  │
│ └────────────────────────────┘                                      │
│                                                                     │
│ Company: Google  │  Country: USA  │  Remote  │  12 weeks           │
│ Stipend: $8,000/mo  │  Visa: Yes  │  Intl: ✅  │  Deadline: Jun 14│
│                                                                     │
│ REQUIRED SKILLS                    MISSING SKILLS                     │
│ ✅ Python  ✅ Git  ✅ SQL          ❌ System Design  ❌ Adv DSA     │
│ ✅ Java    ✅ DSA (basic)          [Learn System Design →]          │
│                                                                     │
│ DESCRIPTION                                                         │
│ Join Google's summer internship program...                          │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 4. Dream Company Profile

```
┌─────────────────────────────────────────────────────────────────────┐
│ [G Logo]  Google                              ⭐ Dream #1          │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐               │
│ │Readiness │ │Open Roles│ │Missing   │ │Est. Time │               │
│ │  64/100  │ │    12    │ │ 3 skills │ │ 8 months │               │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘               │
│                                                                     │
│ HIRING PROCESS                                                      │
│ Apply → Resume Screen → OA → 2 Tech → 1 Behavioral → Offer       │
│                                                                     │
│ SKILL HEATMAP                                                       │
│ Python ████████░░  DSA ██████░░░░  SysDesign ███░░░░░░░          │
│                                                                     │
│ OPEN OPPORTUNITIES (12)              RECOMMENDED ROADMAP →         │
│ ┌─────────────────────────────────────────────────────────────┐    │
│ │ SWE Intern Summer 2026     │ 87% match │ 🔴 2 days          │    │
│ │ Research Intern — AI       │ 72% match │ 🟡 10 days         │    │
│ └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 5. Application Kanban

```
┌─────────────────────────────────────────────────────────────────────┐
│ Applications                    [Table View] [Kanban View ●]        │
├─────────────────────────────────────────────────────────────────────┤
│ Interested │ Applied  │ OA       │ Interview │ Final  │ Offer     │
│ ┌────────┐ │ ┌────────┐│ ┌────────┐│ ┌────────┐│        │           │
│ │SpaceX  │ │ │Google  ││ │Stripe  ││ │Atlass. ││        │           │
│ │Robotics│ │ │SWE     ││ │Eng     ││ │Grad    ││        │           │
│ │        │ │ │Jun 1   ││ │OA: Jun8││ │Int:Jun15│        │           │
│ └────────┘ │ └────────┘│ └────────┘│ └────────┘│        │           │
│ ┌────────┐ │ ┌────────┐│          │          │        │           │
│ │OpenAI  │ │ │NVIDIA  ││          │          │        │           │
│ │Research│ │ │Intern  ││          │          │        │           │
│ └────────┘ │ └────────┘│          │          │        │           │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 6. Readiness Center

```
┌─────────────────────────────────────────────────────────────────────┐
│ Readiness Center — Mission Control                                  │
├─────────────────────────────────────────────────────────────────────┤
│         ╭─────────────╮                                             │
│        │               │                                            │
│        │     64/100     │   ↑ +4 from last week                    │
│        │               │                                            │
│         ╰─────────────╯                                             │
│                                                                     │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐    │
│ │Skills   │ │Projects │ │Resume   │ │DSA      │ │Experience│    │
│ │  72/100 │ │  45/100 │ │  68/100 │ │  55/100 │ │  30/100  │    │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘    │
│                                                                     │
│ DREAM COMPANY READINESS                                             │
│ Google 64 │ OpenAI 58 │ NVIDIA 71 │ SpaceX 42 │ Atlassian 78     │
│                                                                     │
│ SKILL GAP ANALYSIS                                                  │
│ ┌─────────────────────────────────────────────────────────────┐    │
│ │ System Design  │ Critical │ Advanced │ ~6 weeks  │ [Roadmap]│    │
│ │ Advanced DSA   │ Critical │ Advanced │ ~8 weeks  │ [Roadmap]│    │
│ │ Kubernetes     │ Medium   │ Inter.   │ ~3 weeks  │ [Roadmap]│    │
│ └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 7. Learning Roadmap (Interactive Tree)

```
┌─────────────────────────────────────────────────────────────────────┐
│ Roadmap: Software Engineer — Beginner to Intern-Ready              │
│ Progress: ████████░░░░░░░░░░░░  Stage 4 of 10                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ✅ Stage 1: Programming Fundamentals          2 weeks              │
│      │                                                              │
│  ✅ Stage 2: Data Structures                   3 weeks              │
│      │                                                              │
│  ✅ Stage 3: Algorithms                        4 weeks              │
│      │                                                              │
│  🔵 Stage 4: Git & GitHub  ← YOU ARE HERE      1 week               │
│      │   📚 Resources (5)  🛠️ Mini Project (1)  ✓ Assessment     │
│      │                                                              │
│  ○ Stage 5: SQL                                2 weeks              │
│      │                                                              │
│  ○ Stage 6: React                              3 weeks              │
│      │                                                              │
│  ○ Stage 7: TypeScript                         2 weeks              │
│      │                                                              │
│  ○ Stage 8: Node.js                            2 weeks              │
│      │                                                              │
│  ○ Stage 9: Projects                           4 weeks              │
│      │                                                              │
│  ○ Stage 10: Interview Preparation             3 weeks              │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 8. AI Career Coach

```
┌─────────────────────────────────────────────────────────────────────┐
│ AI Career Coach                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │ 🤖 Based on your current readiness (64/100) and skill   │       │
│  │ gaps, a Google internship in 8 months is a STRETCH     │       │
│  │ goal but achievable. Here's your plan...                  │       │
│  │                                                          │       │
│  │ Month 1-2: Advanced DSA (daily)                          │       │
│  │ Month 3-4: System Design fundamentals                    │       │
│  │ Month 5-6: Portfolio projects (2 major)                  │       │
│  │ Month 7: Mock interviews + company prep                  │       │
│  │ Month 8: Apply + interview                               │       │
│  └─────────────────────────────────────────────────────────┘       │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │ 👤 Can I get a Google internship in 8 months?            │       │
│  └─────────────────────────────────────────────────────────┘       │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐      │
│  │ Ask anything about your career...                    [→] │      │
│  └──────────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 9. Mobile Layout

```
┌──────────────────────┐
│ CareerOS    [🔔][☰] │
├──────────────────────┤
│ Good morning, Alex   │
│ ┌──────────────────┐ │
│ │ Readiness: 64    │ │
│ │ ╭────╮           │ │
│ │ │ 64 │  ↑ +4     │ │
│ │ ╰────╯           │ │
│ └──────────────────┘ │
│ TODAY                │
│ ┌──────────────────┐ │
│ │ Apply Google 🔴  │ │
│ │ Study React      │ │
│ │ Follow up MS     │ │
│ └──────────────────┘ │
│ URGENT (3)           │
│ ...                  │
├──────────────────────┤
│ 🏠  🔍  🧠  📋  ⋯  │
└──────────────────────┘
```
