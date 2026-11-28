# Portfolio Website — Build Spec for Antigravity CLI

> Paste this whole file into Antigravity CLI (or save it as `SPEC.md` in an empty repo and say:
> *"Read SPEC.md and build the site phase by phase. Stop after each phase so I can review."*)

Build a personal portfolio for **Raiyyan Tanweer**. The design language is a **neo-brutalist, editorial single-page site** with a cream background, black outlines, hard offset shadows, one yellow accent and a dark mode. A secondary, optional "canvas" page turns the same content into a draggable desk of cards.

The reference is a site I screen-recorded. Match its **structure, spacing, and feel**. Do **not** copy its text, photos, logos or personal details. All copy below is mine.

---

## 1. Tech stack

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS** with the design tokens below defined as CSS variables
- **Framer Motion** for small reveals and hover motion only
- Font: **Space Grotesk** (via `next/font/google`), plus a mono font (e.g. JetBrains Mono) for small uppercase labels
- No backend. All content lives in one typed file: `src/content/site.ts`
- Deploy target: Vercel (static export is fine)
- Put my resume at `public/resume.pdf` and link it from the "Résumé PDF ↓" buttons

---

## 2. Design tokens

Define on `:root`, override under `[data-theme="dark"]`. Respect `prefers-color-scheme` on first load, then persist the user's toggle in `localStorage` (wrapped in try/catch).

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F4F1EA` (warm cream) | `#15151F` (deep navy-ink) |
| `--surface` | `#FBFAF6` | `#1C1C2A` |
| `--ink` | `#141414` | `#C9CCF5` (soft periwinkle) |
| `--muted` | `#5B5B55` | `#8E91B8` |
| `--accent` | `#FFD60A` (yellow) | `#E3B778` (warm gold) |
| `--line` | `#141414` | `#C9CCF5` |
| `--grid` | `rgba(20,20,20,.07)` | `rgba(201,204,245,.07)` |

Shared styling rules:

- **Borders:** `2px solid var(--line)`; **radius:** 14–18px on cards, fully rounded (pill) on buttons and chips
- **Hard shadow:** `4px 4px 0 var(--line)` on cards, buttons and screenshot frames. On hover, translate `-2px, -2px` and grow the shadow to `6px 6px 0`; on press, translate `2px, 2px` and drop the shadow to `0`
- **Section eyebrow:** tiny uppercase mono label + a thin horizontal rule running after it (e.g. `ABOUT ———————`), then a large heading below
- **Max content width** about 1000px, centred, generous vertical rhythm (100–140px between sections)
- **Headings:** Space Grotesk, tight tracking, weight 700; body 17–18px with relaxed line-height
- Sticky, translucent top navbar with a bottom border; every section is anchored for smooth scrolling
- Fully responsive. Layouts collapse to one column under ~800px. Respect `prefers-reduced-motion`

---

## 3. Page structure (single page, in this order)

### 3.1 Navbar (sticky)
- Left: logo badge: a yellow rounded square with black outline and hard shadow, text **RT**, with a small black dot in the bottom-left corner
- Centre/right links: **About · Skills · Experience · Work · Contact** (scroll-spy highlights the current one)
- Theme toggle (round outlined icon button: sun/moon)
- **Résumé PDF ↓** pill button (outlined, hard shadow) linking to `/resume.pdf`

### 3.2 Hero
- Background: a faint square **grid of thin lines** (about 74px cells) plus a soft **yellow radial glow** in the top-left (gold glow in dark mode)
- Eyebrow: `KARCHANA, INDIA` + rule
- Huge name stacked on two lines: **RAIYYAN / TANWEER** (very bold, tight leading, `clamp()` sizing so it dominates the viewport)
- Tagline (large, medium weight, selected words bold):
  *"Computer science student building **data-driven and AI projects** that solve real problems."*
- Row of actions:
  - Primary pill **"See the work →"** with a yellow circular arrow
  - Dashed-outline pill: `• There's a far more fun version of this` + small yellow badge **highly recommended**, linking to `/canvas`

### 3.3 About — "Hi there!"
- Two columns: framed photo on the left (rounded rectangle, thick outline, hard shadow; use a placeholder `public/me.jpg` I will replace), text on the right
- Copy (understated, first person; edit lightly if needed):
  *"I'm a computer science student who likes turning ideas into working software. I started with C and competitive programming, and now spend most of my time in Python, data science and AI. I enjoy building voice agents, gesture-based interfaces and small games, anything where a clear idea becomes something people can actually use."*

### 3.4 Skills — "What I build with" (eyebrow: `TOOLBOX`)
Grouped rows: a small uppercase label on the left, chips on the right. Chips are pills with a tiny logo icon (use `simple-icons` / `react-icons`) and text; unlogoed concepts get plain text chips.

- **Languages:** C, C++, Python, JavaScript
- **Frontend:** HTML, CSS, React.js
- **Data & ML:** Pandas, NumPy, scikit-learn, MediaPipe *(keep only what I actually use; mark with `// TODO confirm`)*
- **AI & Voice:** LLM APIs, Voice agents, Speech recognition
- **Tools:** Git, GitHub, Firebase, VS Code

Chips lift on hover (same hover rule as cards).

### 3.5 Experience — "Where I've been" (eyebrow: `EXPERIENCE`)
Two-column layout:
- **Left (sticky list):** timeline items with a small dot; the active one gets a filled yellow dot and a highlighted row (title + role · year). Clicking scrolls the right column to it
- **Right:** stack of white cards, each with: `Date · Place/Format` line, a few bullets with **small yellow square bullet markers**, key phrases in bold, and tech tag chips at the bottom

Entries (fill dates with `TODO`, I will edit):
1. **UHACK 4.0** — Hackathon participant. Worked on open innovation and software project ideas
2. **Smart India Hackathon** — "Waste-to-Value": AI-driven industrial waste management for mining and metallurgy
3. **Open Source Day lab** — knowledge graph on the Wikimedia Structured Wikipedia dataset with a Streamlit app that surfaces missing connections
4. **Technical & group discussion activities** — communication and teamwork practice

### 3.6 Work — "Four things worth opening" (eyebrow: `SELECTED WORK`)
Alternating two-column rows (image left/text right, then flipped). Each row has:
- **Device-frame screenshot:** a rounded laptop-style frame (thick outline, hard shadow, thin bezel). Use placeholder images in `public/work/<slug>.png`
- `01 / 2026 · Category` mono label, big title, one-line tagline, short description
- Optional yellow **award badge** (trophy emoji + text, yellow pill with outline)
- Tech chips (outlined, small)
- **"Read the write-up →"** outlined pill button linking to `/work/<slug>` (simple MDX or static page per project)

Projects:

1. **Nova** — *Voice AI agent for a dental clinic.* Built on the Omni Dimensions platform; handles appointment booking, rescheduling and cancellations through inbound calls. Stack: GPT-4o-mini, Deepgram Nova-3, Cartesia Sonic-3.5
2. **Handy AI** — *Control visual effects with your hands.* Browser-based hand-gesture experience using MediaPipe Hands with 15+ classified gestures and multiple effect modes, shipped as a single HTML file
3. **MindMaze** — *Snake & Ladder as a mental-wellness journey.* A hackathon game that reframes the classic board game around reflection and well-being. Stack: JavaScript
4. **The Valyrian Edge** — *Smart resource allocation prototype.* Entry for Google Solution Challenge 2026

Under the four rows, add a compact **"More"** strip (small cards): *Netflix Movies & TV Shows analysis* (broadcast-style website + Python script), *Python Voice Assistant*, *MernInnovate* (open innovation platform concept, MERN).

### 3.7 The rest of it (eyebrow: `THE REST OF IT`) — "Education, certifications, links"
Three equal tall cards in a row (stack on mobile). Each card has a mono label, then items separated by thin rules:

- **Education**
  - B.Tech, Computer Science Engineering — United College of Engineering and Research · SGPA 7.45 · 2025 – 2029
  - Class XII — St. Xavier School, CBSE · 2024
- **Certifications**
  - Python for Data Science — NPTEL
  - Develop Serverless Apps with Firebase — Google Cloud
  - Amplify Your Communication Skills with Generative AI — LinkedIn Learning
  - Group Discussion Certification — TCS
- **Links**
  - GitHub, LinkedIn, Résumé (each as a text link with a yellow underline highlight that fills on hover)

### 3.8 Contact — "Let's build something." (eyebrow: none)
- Full-width band with a subtle gradient background
- Huge two-line heading: **Let's build / something.**
- Sub-line: *"Open to internships, collaborations and interesting problems. Email is the fastest way to reach me."*
- Email as a large link with a yellow underline: `raiyyantanweer839@gmail.com`
- Pills: **GitHub ↗**, **LinkedIn ↗**, **Résumé ↓**
  - GitHub: `https://github.com/raiyyantanweer`
  - LinkedIn: `https://linkedin.com/in/raiyyan-tanweer-12a84b395`
- Dashed-border box: **"Oh, and this page is the boring half."** with a short playful paragraph about the canvas and a yellow **"Open the canvas →"** button. Add the note *"Only desktops supported."* under the button

### 3.8b Footer
`Raiyyan Tanweer · Karchana, India` on the left and a small friendly line on the right (e.g. *"Thanks for scrolling all the way down :)"*). A circular outlined **back-to-top ↑** button floats bottom-right once the user scrolls.

---

## 4. Canvas page (`/canvas`) — Phase 3, desktop only

A "desk, not a page": an infinite, pannable, zoomable surface with draggable cards.

- **Top toolbar (floating pill):** Fit all · Minimise all · Go to ▾ · Random · Arrange ▾ · Theme ▾ · The site · Sound ▾ (sound optional)
- **Bottom dock (floating pill):** round, pastel-coloured icon buttons, one per card (About, Work, Experience, Stack, Contact, Résumé, Writing/Notes, Contributions, Themes, Now, Arcade) + GitHub and LinkedIn shortcuts. Hover shows a tooltip. Click opens or focuses the card
- **Cards:** pastel header bar with icon + title + close button, thick outline, hard shadow, content inside. Drag by the header, bring-to-front on click, minimise/restore
- **Pan:** drag the background. **Zoom:** wheel/pinch, with a zoom % control bottom-right
- **First-visit tutorial card:** *"This is a desk, not a page. Drag the background to move around. Nothing scrolls here, everything is just somewhere."* with Skip / Next
- **Deep links:** `/canvas?card=work` opens and focuses that card
- **Theme card:** swatches for light themes (Cream, Rosé Pine Dawn, Gruvbox Light, Solarized Light, Catppuccin Latte) and dark themes (Catppuccin Mocha, Rosé Pine, Nord, Gruvbox Dark, Dracula, Tokyo Night, Solarized Dark, One Dark). Changing theme swaps the CSS variables site-wide
- **Fun cards (pick 2–3):** typing test, Notes (saved in `localStorage`), "Now" (a short snapshot of what I'm working on), a small game. Keep each tiny
- Below 1024px, `/canvas` shows a friendly "desktop only" message with a link back to the main site

---

## 5. Content file shape

Create `src/content/site.ts` and keep **all** copy there so I can edit without touching components:

```ts
export const site = {
  name: "Raiyyan Tanweer",
  initials: "RT",
  location: "Karchana, India",
  tagline: "...",
  email: "raiyyantanweer839@gmail.com",
  links: { github: "...", linkedin: "...", resume: "/resume.pdf" },
  about: "...",
  skills: [{ group: "Languages", items: [{ name: "Python", icon: "python" }] }],
  experience: [{ id, title, role, date, place, bullets: [], tags: [] }],
  work: [{ slug, index, year, category, title, tagline, description, award?, tags, image }],
  more: [],
  education: [],
  certifications: [],
};
```

---

## 6. File structure

```
src/
  app/
    layout.tsx            # fonts, theme script (prevents flash), metadata
    page.tsx              # composes the sections
    canvas/page.tsx
    work/[slug]/page.tsx
  components/
    Navbar.tsx  Hero.tsx  About.tsx  Toolbox.tsx  Experience.tsx
    Work.tsx  DeviceFrame.tsx  RestOfIt.tsx  Contact.tsx  Footer.tsx
    ui/ Button.tsx  Chip.tsx  Card.tsx  Eyebrow.tsx  ThemeToggle.tsx
    canvas/ Desk.tsx  Dock.tsx  Toolbar.tsx  CanvasCard.tsx
  content/site.ts
  styles/globals.css      # tokens + grid background + utilities
public/
  resume.pdf  me.jpg  work/*.png  favicon (yellow "RT" badge)
```

---

## 7. Build order (stop and show me after each phase)

1. **Phase 1: Foundation:** project setup, tokens, fonts, theme toggle (no flash on load), navbar, hero, footer
2. **Phase 2: Main page sections:** About, Toolbox, Experience (sticky timeline), Work (alternating rows with device frames), Rest of it, Contact. Wire everything to `site.ts`
3. **Phase 3: Project pages:** `/work/[slug]` write-ups with the same styling
4. **Phase 4: Canvas:** desk, dock, toolbar, 4–5 cards first, then the rest
5. **Phase 5: Polish:** reduced-motion support, keyboard focus rings, alt text, meta tags + OG image, Lighthouse ≥ 90 on all four scores

## 8. Rules for the agent

- Don't invent facts about me. Where details are missing, add a visible `// TODO` in `site.ts` instead of guessing
- No remote images or fonts beyond Google Fonts; use local placeholders
- Every interactive element is keyboard accessible, with visible focus styles
- Keep components small and typed; no unused dependencies
- Run `npm run build` and `npm run lint` at the end of each phase and fix errors before stopping
- Wrap all `localStorage` access in try/catch and handle empty values
