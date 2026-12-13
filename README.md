# RAWAT — Creative Developer & Digital Creator

An interactive personal portfolio experience for **RAWAT**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and GSAP ScrollTrigger.

**Tagline:** *BUILDING IDEAS INTO DIGITAL EXPERIENCES.*

## Features

- **Scroll-Controlled Cinematic Video Hero**:
  - Desktop (`public/media/rawat-hero.mp4`, 1280×720 H.264) and mobile-optimized (`public/media/rawat-hero-mobile.mp4`, 854×480 H.264) encoded with compact GOP (`-g 3`, CABAC, `+faststart`) from the supplied `video_frames_compressed.zip` frames for responsive bidirectional seeking.
  - **True Scroll Scrubbing**: Pinned hero stage driven by GSAP ScrollTrigger + `requestAnimationFrame` (`video.currentTime` synchronized directly to scroll progress—starts paused on Frame 1, advances forward on scroll down, freezes when scrolling stops, reverses on scroll up, and returns to Frame 1 at the top).
  - Fallback Frame 1 poster image (`public/media/rawat-hero-poster.jpg`), `Save-Data`/slow-connection fallback, and `prefers-reduced-motion` static mode.
- **Custom RAWAT Brand Identity**:
  - Bespoke geometric SVG brand emblem (`BrandMark`), architectural split-tone typography (`Barlow Condensed`, `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`), and deep obsidian/charcoal palette with electric blue & violet accents.
- **Interactive Portfolio Sections**:
  - **Home**: Cinematic video hero, preloader sequence, scroll progress beam, custom pointer aura, and floating action triggers.
  - **About**: `"BEHIND THE CODE."` story paired with RAWAT's portrait frame and 8 animated interest cards.
  - **Skills**: Interactive category filtering (`Frontend`, `Backend and Programming`, `Tools and Platforms`, `AI and Creative Technology`) with animated equalizer visuals and zero fabricated percentage bars.
  - **Projects**: Showcase of 6 project concepts and builds (`RAWAT AI / LIZA AI`, `BROKEN STAR FF ESPORTS`, `RAWAT CARD STORE`, `RAWAT DELIVERY`, `MUSIC STUDIO`, `PERSONAL PORTFOLIO`) with interactive modal previews.
  - **Journey**: Scroll-linked `"MY JOURNEY OF BUILDING."` progression timeline.
  - **Content & Social**: `"CREATING BEYOND THE SCREEN."` creative focus strip and verified links to Instagram (`@itsmeparam2026`) and YouTube channels (`BROKEN GAMING LIVE`, `BROKEN STAR FF`).
  - **Contact**: `"HAVE AN IDEA? LET'S BUILD IT."` with client + server validation (`POST /api/contact`), optional Resend or webhook email integration, and transparent fallback handling when email delivery is unconfigured.

## Getting Started Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Optional Environment Configuration

Copy `.env.example` to `.env.local` if you want to configure a public email address, GitHub profile link, or real email delivery for the contact form:

```bash
cp .env.example .env.local
```

Available environment variables:
- `NEXT_PUBLIC_CONTACT_EMAIL`: Public contact email displayed in the Social & Contact sections (defaults to `bsfrawat01@gmail.com`).
- `NEXT_PUBLIC_GITHUB_URL`: Optional GitHub profile URL (only displayed when provided).
- `RESEND_API_KEY` & `CONTACT_TO_EMAIL`: Enables real email delivery via Resend in `/api/contact`.
- `CONTACT_WEBHOOK_URL`: Alternative webhook URL for receiving contact form submissions.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build

```bash
npm run build
npm run start
```
