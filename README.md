# InteractUp — Website Reimagination (InteractUp Nexus Hackathon, Round 1)

A ground-up redesign and static web application for **InteractUp**, a 100% free national-level NGO, student leadership, and public-speaking community. Built strictly with semantic HTML, modern CSS, and vanilla JavaScript — zero frameworks, zero build step, and ready for zero-config static deployment on Vercel.

---

## Concept & Design Decisions

- **Editorial High-Contrast Rhythm:** Replaced the previous dark-purple dashboard shell with an alternating deep-navy (`#081226`) and warm off-white (`#FAF7F2`) editorial flow, anchored by royal blue (`#2563EB`), sky (`#38BDF8`), and streak-gold (`#F5B544` reserved for certificate milestones) accents.
- **Typography & Readability:** Uses **Space Grotesk** for display headings and **Inter** (`16px` base body size) for comfortable reading across mobile (`390px+`) and desktop viewports.
- **Zero External Image Dependencies:** All graphics, animated gradient meshes, waveforms, and icons are crafted using pure CSS and inline SVGs for instant loading and zero broken media links.
- **Factual Integrity:** Uses only verified InteractUp figures (`5,000+` online members, `14+` active initiatives, `400+` business casing outlines solved, `300+` students helped conquer stage anxiety, `100%` free) and role-only attribution for community stories.

---

## Key Features

1. **Sticky Glass Navigation, Announcement Bar & Notifications:** Top dismissible announcement bar (`localStorage`-persisted), Notification Bell dropdown synced directly from the Events & Announcements cards (badge count + `Mark all read` persisted in `localStorage`), visible header **Login** button across desktop & mobile, active section tracking, and mobile drawer.
2. **Hero & Live Animated Counters:** Built around InteractUp's guiding line (*"You don't have to be great to start, but you have to start to be great"*) with CSS gradient mesh and animated impact counters.
3. **Choose Your Path (4-Audience Tab System):** Tailored value propositions, 3 concrete benefits, and pre-filled Join CTAs for:
   - **Students & Young Professionals**
   - **Colleges & Educational Institutions**
   - **Companies, Brands & Potential Partners**
   - **Communities, Event Participants & Aspiring Entrepreneurs**
4. **Initiatives Grid (01–08) + Accessible Modal:** Complete cards for *30-Second Speaker Booth*, *Fluency Chapters*, *Connect Circle*, *Mind Nutrients*, *Startup Launchpad*, *Leader Talks*, *Debates & Battles*, and *Workshops & Meetups*. Each opens a modal detailing what it is, who it is for, and how to join.
5. **Interactive Zone — Tabbed 5-Tool Workspace (`#experiences`):** State-preserving sliding tab bar (*Speak Booth · Script Analyzer · Find Your Circle · Streak & Verify · Flashcards*) keeping timers, drafts, and progress intact across tab switches:
   - **30-Second Speaker Booth:** Random impromptu prompt picker (13 prompts), 30-second countdown, animated waveform, optional Web Speech API microphone capture with graceful fallback, and a Practice Diagnostic scorecard (time spoken, pace estimate, motivational feedback, and Fluency Chapters CTA).
   - **Speech Script Analyzer (`#script-analyzer`):** 100% client-side script check below the Speaker Booth computing word & sentence count, natural (`130 WPM`) and custom-pace speaking time, filler breakdown (`um`, `uh`, `like`, `actually`, `basically`, `literally`, `you know`, sentence-start `so`), long-sentence breath warnings (`> 25` words), and numeric verdicts with zero uploads or storage.
   - **Find Your Circle Quiz:** 3-question interactive matcher recommending the best-fitting InteractUp initiative with direct Join pre-selection.
   - **Certificate Streak Ladder (Levels 1–5) & Demo Certificate Verifier (`#cert-verifier`):** Interactive milestone explorer paired directly underneath with a demo Certificate Verifier checking format (`IU-CERT-L<1-5>-<4 digits>`) against a 3-record sample registry (`IU-CERT-L3-4821` matching the Demo Member Portal dashboard, `IU-CERT-L5-9001`, `IU-CERT-L1-1024`).
   - **Mind Nutrients Flashcards (`#flashcards`):** 12-card interactive deck (`Word Power`, `Speaking Tips`, `Quick Drills`) with 3D CSS flip, keyboard-accessible controls (`Previous`, `Flip`, `Next`, `Shuffle`), distinct category chips, and progress indicator.
6. **30-Day Confidence Challenge (`#challenge`):** 30 progressive daily speaking micro-tasks organized in 4 collapsible Week Accordions (Week 1 open by default), saved in `localStorage` on the user's own device (no backend), mapped to existing L1–L5 Streak Levels with progress bar, milestone prompts (Days 7/14/21), Day 30 confetti + achievement copy summary, and confirmed reset.
7. **Events & Announcements Filter:** Working category filter (`All`, `Community`, `Opportunities`, `Events`) without fabricated calendar dates.
8. **Illustrated Event Gallery — "Moments at InteractUp" (`#gallery`):** Explicitly labelled illustrated tour with 8 pure CSS + inline SVG session tiles, animated category filters (`All`, `Speaking`, `Debates`, `Workshops`, `Community`), live count readout (`Showing X of 8`), and accessible lightbox modal.
9. **Impact & National Core Committee:** Role-only community stories and an interactive tenure switcher (`2026–27`, `2025–26`, `Founding`) highlighting Leadership, Operations, Events, and Media wings.
10. **Light / Dark Theme Toggle & Demo Member Portal:** Persistent Cream Light / Deep Navy Dark theme toggle (`localStorage` + `<head>` no-flash script) and a front-end Demo Member Portal overlay (`demo@interactup.in` / `demo1234`) with interactive sample dashboard (`IU-CERT-L3-4821`).
11. **FAQ Accordion & Validated Join / Partner Form:** Full client-side validation and pre-filled WhatsApp handoff (`COMMUNITY_WHATSAPP_NUMBER` configurable in one constant at the top of `script.js`).

---

## How the 4 Audiences Are Served

| Audience | Dedicated Experience & Entry Point |
| :--- | :--- |
| **Students & Young Professionals** | *Students* tab in Choose Your Path, interactive Speaker Booth, Find Your Circle quiz, Fluency Chapters, Certificate Streak Ladder |
| **Colleges & Educational Institutions** | *Colleges* tab, University Immersion Program (New Delhi edition) highlights, Campus Immersion Inquiry CTA in the Partner Band |
| **Companies, Brands & Potential Partners** | *Companies & Partners* tab, Partner With Us CTA band pre-selecting partnership inquiries in the Join form |
| **Communities & Aspiring Entrepreneurs** | *Entrepreneurs* tab, Startup Launchpad (MVP feedback + co-founder matching), Connect Circle mixers, Mind Nutrients circles (6–7 members) |

---

## Tech Stack

- **HTML5** (`index.html`): Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), ARIA roles for tabs, modal dialog, accordion, and live regions.
- **CSS3** (`style.css`): CSS custom properties, mobile-first grid/flexbox layouts, CSS marquee, animated gradient mesh, and `@media (prefers-reduced-motion: reduce)` support.
- **Vanilla JavaScript** (`script.js`): Modular event-driven architecture with `IntersectionObserver` scroll reveals, Web Speech API progressive enhancement, and zero external libraries.

---

## Team & Links

- **Team Name:** AshtraX
- **Team Leader:** Sanket Landage
- **Team Members:** Kajal Rajput and Divyanshu Singh Chauhan
- **Live Website:** https://interactup-redesign.vercel.app/
- **Submission Source Code:** https://github.com/sanketlandge767-rgb/interactup-redesign
- **Google Drive Folder (Walkthrough Video):** https://drive.google.com/drive/folders/1Uh_Endw9AtZmUyQNgR6p2Y2uNuMLatfu?usp=sharing

---

## Tools & AI Disclosure

- **Technology:** Hand-written HTML5, CSS3 and vanilla JavaScript, with no framework and no build tools. Deployed on Vercel; source hosted on GitHub.
- **Development:** Google Antigravity was used as the development environment, with an AI coding agent implementing changes from detailed written specifications prepared by the team.
- **AI assistance:** Muse (Meta AI assistant) was used for auditing the original website, planning the structure and feature set, writing implementation specifications, and reviewing the results against the brief.
- **Video:** The walkthrough video was screen-recorded from the live deployed website with Playwright and edited with FFmpeg. Its voiceover is a locally generated neural text-to-speech voice using Piper TTS.
- **Content:** InteractUp's published facts were taken from www.interactup.in. No photographs, testimonials, names or statistics were fabricated, and demo data is labelled as demo wherever it appears.

---

## Running Locally

Because this project has zero build steps or dependencies, you can run it in either way:

1. **Direct Open:** Double-click `index.html` (or open it in any modern browser).
2. **Local Static Server (recommended for Web Speech API testing):**
   ```bash
   npx serve .
   # or
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

The WhatsApp handoff uses InteractUp's public volunteering number configured at line 6 of `script.js`:
```js
const COMMUNITY_WHATSAPP_NUMBER = "918383848516";
```

---

## Deploying on Vercel (Zero Config)

1. Push the `interactup-redesign` repository to GitHub (or import the folder via Vercel CLI).
2. In Vercel, click **Add New Project** and select this repository.
3. Keep **Framework Preset** as `Other` and leave **Build Command** and **Output Directory** blank/default (root directory `.`).
4. Click **Deploy** — `index.html`, `style.css`, and `script.js` are served directly as static assets.
