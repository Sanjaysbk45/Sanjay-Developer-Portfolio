# Sanjay M — Developer Portfolio

Personal portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- **Hero & Studio Portrait:** Animated role transitions, availability badge, natural portrait framing, resume download (`public/Sanjay_M_Resume.pdf`), and direct GitHub/LinkedIn links.
- **About & Technical Skills:** Organized across Programming Languages, Frontend, Backend, Databases, Developer Tools, and AI & Emerging Technologies.
- **Experience Timeline:** Chronological work and internship history.
- **Featured Projects:** Showcase cards for **FreelanceFlow** and **NicheLink** with multi-view screenshots and an interactive click-to-inspect lightbox.
- **Live GitHub Integration:** Fetches profile stats, public repositories, language breakdown, and recent public events from `https://api.github.com/users/Sanjaysbk45` with a verified fallback snapshot if offline or rate-limited.
- **LinkedIn, Education & Contact:** Dedicated networking CTA, B.Tech CSE & certifications showcase, one-click email/LinkedIn copy, and email composer form.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Replacing the Resume PDF

Replace `public/Sanjay_M_Resume.pdf` with your latest PDF keeping the same filename (or update `resumePath` in `src/data/portfolioData.ts`).
