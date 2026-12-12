# Design Hacks 2027 — CEG Tech Forum

Official web application for **Design Hacks 2027**, a national-level engineering design hackathon organised by **CEG Tech Forum (CTF)**, College of Engineering, Guindy, Anna University across four independent tracks: **ECE**, **EEE**, **Mechanical**, and **Civil**.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4
- **3D & Motion:** Three.js, GSAP (ScrollTrigger), Lenis
- **Routing & UI:** React Router DOM v7, Lucide React, Radix UI Accordion

---

## Available Routes

All routes are configured for client-side SPA navigation with Cloudflare Pages fallback (`public/_redirects`):

- `/` — Home & Hero Countdown
- `/about` — About Design Hacks 2027, CEG Tech Forum & Kurukshetra
- `/tracks` — Engineering Tracks (ECE, EEE, Mechanical, Civil)
- `/prizes` — Prize Pool & Awards
- `/timeline` — Live Event Schedule
- `/rules` — Rules, Eligibility & Round 1 Downloads
- `/mentorship` — Call for Mentors
- `/faqs` — Frequently Asked Questions
- `/contact` — Footer, Ask Us Form & Coordinators

---

## Running Locally on Another Machine

### Prerequisites

- **Node.js** `20+` (LTS recommended) and **npm**
- **Git**

### Setup & Commands

```bash
# 1. Clone the repository
git clone https://github.com/navin-ist/DESIGN-HACKS.git

# 2. Enter the project folder
cd DESIGN-HACKS

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
```

Open the local URL printed in your terminal (by default `http://localhost:5173`).

### Additional Scripts

```bash
# Type-check and build production bundle into dist/
npm run build

# Preview the production build locally
npm run preview

# Run Oxlint checks
npm run lint
```

---

## Deploying to Cloudflare Pages

This repository is pre-configured for **Cloudflare Pages** (no backend or environment variables required).

### Option A: Deploy via Cloudflare Dashboard (Git Integration — Recommended)

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the GitHub repository **`navin-ist/DESIGN-HACKS`**.
3. Configure the build settings:
   - **Production branch:** `main`
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**. Every future push to `main` will automatically rebuild and deploy.
5. *(Optional)* Under **Custom domains**, add your domain (e.g., `designhacks.cegtechforum.in`) and let Cloudflare configure the DNS `CNAME` record.

### Option B: Deploy from Local Machine via Wrangler CLI

```bash
npm install
npm run build
npx wrangler pages deploy dist --project-name design-hacks
```

### Pre-Configured Cloudflare Settings

- **SPA Routing (`public/_redirects`):** `/* /index.html 200` ensures direct visits and page refreshes on `/about`, `/tracks`, `/prizes`, `/timeline`, `/rules`, `/mentorship`, `/faqs`, and `/contact` work cleanly.
- **Caching & Security (`public/_headers`):** Sets `no-cache` on `/index.html`, immutable 1-year caching on `/assets/*`, and standard security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
- **SEO & Link Previews (`index.html`, `public/robots.txt`):** Includes Open Graph, Twitter Card, and `schema.org/Event` JSON-LD metadata.

### Post-Deploy Note (Ask Us Email Form)

The **Ask Us** form in the footer sends queries to `designhacks@cegtechforum.in` via FormSubmit. On the very first submission from your live Cloudflare domain, FormSubmit sends a one-time **Activate Form** email to `designhacks@cegtechforum.in`—click that confirmation link once to enable live email delivery.
