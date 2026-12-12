# Design Hacks 2027 — CEG Tech Forum

Official web application for **Design Hacks 2027**, an engineering design hackathon organised by **CEG Tech Forum (CTF)**, College of Engineering, Guindy, Anna University across four tracks: **ECE**, **EEE**, **Mechanical**, and **Civil**.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4
- **3D & Motion**: Three.js, GSAP (ScrollTrigger), Lenis
- **Routing & UI**: React Router DOM v7, Lucide React, Radix UI Accordion

## Available Routes

All routes are configured for client-side SPA navigation with Cloudflare Pages fallback (`public/_redirects`):

- `/` — Home & Hero Countdown
- `/about` — About Design Hacks 2027, CEG Tech Forum & Kurukshetra
- `/tracks` — Engineering Tracks (ECE, EEE, Mechanical, Civil)
- `/prizes` — Prize Pool & Awards
- `/timeline` — Event Schedule
- `/rules` — Rules, Eligibility & Round 1 Downloads
- `/mentorship` — Call for Mentors
- `/faqs` — Frequently Asked Questions
- `/contact` — Footer, Ask Us Form & Coordinators

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build production bundle into dist/
npm run build

# Lint codebase
npm run lint

# Preview production build locally
npm run preview
```

## Cloudflare Pages Deployment

This repository is pre-configured for **Cloudflare Pages**:

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **SPA Routing**: Handled by `public/_redirects` (`/* /index.html 200`)
- **Caching & Security Headers**: Handled by `public/_headers`
- **SEO & Preview Metadata**: Configured in `index.html` and `public/robots.txt`
