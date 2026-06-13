# CareerOS AI — Design System

**Aesthetic:** Apple × Linear × Notion × Stripe × Vercel × Arc  
**Primary mode:** Dark  
**Philosophy:** Clean, minimal, fast, elegant, information-dense

---

## Color Tokens

### Dark Mode (Primary)

```css
:root[data-theme="dark"] {
  --background: 222 47% 5%;           /* #0A0E1A — deep navy-black */
  --foreground: 210 40% 98%;          /* #F8FAFC */
  --card: 222 47% 8%;                 /* #0F1423 */
  --card-foreground: 210 40% 98%;
  --popover: 222 47% 10%;
  --muted: 217 33% 14%;               /* #1A2035 */
  --muted-foreground: 215 20% 55%;    /* #7B8BA5 */
  --border: 217 33% 16%;              /* #1E2640 */
  --input: 217 33% 14%;
  
  /* Accent — actions */
  --primary: 217 91% 60%;             /* #3B82F6 — blue */
  --primary-foreground: 0 0% 100%;
  
  /* Semantic */
  --success: 142 71% 45%;             /* #22C55E — green */
  --warning: 38 92% 50%;              /* #F59E0B — orange */
  --destructive: 0 84% 60%;           /* #EF4444 — red */
  --urgent: 0 72% 51%;                /* #DC2626 — deadline red */
  
  /* Glassmorphism */
  --glass-bg: 222 47% 8% / 0.6;
  --glass-border: 217 33% 20% / 0.3;
  --glass-blur: 16px;
  
  /* Glow accents */
  --glow-primary: 217 91% 60% / 0.15;
  --glow-success: 142 71% 45% / 0.15;
}
```

### Light Mode

```css
:root[data-theme="light"] {
  --background: 0 0% 100%;
  --foreground: 222 47% 11%;
  --card: 0 0% 100%;
  --muted: 210 40% 96%;
  --muted-foreground: 215 16% 47%;
  --border: 214 32% 91%;
  --primary: 217 91% 50%;
}
```

### Urgency Colors

| Level | Color | Usage |
|-------|-------|-------|
| Green | `#22C55E` | >14 days remaining |
| Yellow | `#F59E0B` | 3–14 days |
| Red | `#EF4444` | <3 days |

---

## Typography

**Font Stack:**
- Sans: `Geist Sans` (primary), `Inter` (fallback)
- Mono: `Geist Mono`, `JetBrains Mono`

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `display` | 36px / 2.25rem | 700 | Dashboard hero |
| `h1` | 30px / 1.875rem | 600 | Page titles |
| `h2` | 24px / 1.5rem | 600 | Section headings |
| `h3` | 20px / 1.25rem | 500 | Card titles |
| `body` | 14px / 0.875rem | 400 | Default text |
| `small` | 12px / 0.75rem | 400 | Labels, metadata |
| `mono` | 13px | 400 | Code, scores |

**Line heights:** 1.2 (headings), 1.5 (body), 1.6 (long-form)

---

## Spacing Scale

Base unit: 4px

| Token | Value |
|-------|-------|
| `xs` | 4px |
| `sm` | 8px |
| `md` | 16px |
| `lg` | 24px |
| `xl` | 32px |
| `2xl` | 48px |
| `3xl` | 64px |

**Page padding:** 24px desktop, 16px mobile  
**Card padding:** 20px  
**Section gap:** 32px

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 6px | Buttons, inputs |
| `md` | 8px | Cards |
| `lg` | 12px | Modals, panels |
| `xl` | 16px | Feature cards |
| `full` | 9999px | Avatars, pills |

---

## Shadows

```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.3);
--shadow-md: 0 4px 12px rgba(0,0,0,0.4);
--shadow-lg: 0 8px 24px rgba(0,0,0,0.5);
--shadow-glow: 0 0 20px var(--glow-primary);
```

Dark mode uses subtle elevation via border + background contrast, not heavy shadows.

---

## Glassmorphism

```css
.glass {
  background: hsla(var(--glass-bg));
  backdrop-filter: blur(var(--glass-blur));
  border: 1px solid hsla(var(--glass-border));
}
```

Used for: sidebar, modal overlays, floating cards, command palette.

---

## Components

### Cards
- Background: `--card`
- Border: 1px `--border`
- Radius: `--radius-md`
- Hover: subtle border brighten + `translateY(-1px)` + shadow

### Buttons
| Variant | Style |
|---------|-------|
| Primary | Blue fill, white text |
| Secondary | Muted bg, border |
| Ghost | Transparent, hover muted |
| Destructive | Red fill |
| Urgent | Red outline, pulse animation |

### Badges
- Pill shape, mono font for scores
- Urgency badges with dot indicator + color

### Progress Rings
- SVG circular progress (readiness score)
- Animated stroke on load (Framer Motion)
- Color gradient based on score (red → yellow → green)

### Data Tables
- Linear-style: compact rows, 40px height
- Sticky header, zebra on hover
- Sortable columns with arrow indicators

---

## Animation Guidelines

**Framer Motion defaults:**
```typescript
const spring = { type: "spring", stiffness: 300, damping: 30 };
const fadeIn = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3 } };
```

| Interaction | Animation |
|-------------|-----------|
| Page transition | Fade + slide up (8px), 300ms |
| Card hover | Scale 1.01, border glow, 200ms |
| Button press | Scale 0.98, 100ms |
| Progress ring | Stroke animate 0→value, 1.2s ease |
| Achievement unlock | Scale bounce + confetti particles |
| Skeleton | Shimmer gradient, 1.5s loop |
| Sidebar collapse | Width spring animation |

**Rule:** All animations respect `prefers-reduced-motion`.

---

## Iconography

- Library: `lucide-react`
- Size: 16px (inline), 20px (nav), 24px (feature)
- Stroke width: 1.5px

---

## Layout Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| `sm` | 640px | Single column |
| `md` | 768px | Collapsible sidebar |
| `lg` | 1024px | Full sidebar (240px) |
| `xl` | 1280px | Sidebar + wide content |
| `2xl` | 1536px | Max content width 1400px |

---

## Accessibility

- Focus rings: 2px blue outline, 2px offset
- Color contrast: WCAG AA minimum (4.5:1 body, 3:1 large)
- All interactive elements: min 44×44px touch target
- Screen reader: aria-labels on icons, live regions for toasts
- Keyboard: full tab navigation, ⌘K command palette

---

## Empty States

Illustration style: minimal line art, muted colors  
Structure: Icon + Title + Description + Primary CTA  
Example: "No applications yet" → "Start by exploring opportunities" → [Browse Opportunities]

---

## Loading States

- Page: full skeleton matching layout shape
- Cards: shimmer rectangles
- Charts: pulsing placeholder bars
- AI: typing indicator with animated dots
- Never show spinners alone — always skeleton shapes
