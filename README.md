# Itieoboro Eyika — Portfolio Website

A production-ready Next.js portfolio built with Tailwind CSS and Framer Motion.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS + custom CSS variables
- **Animations**: Framer Motion
- **Deployment**: Vercel-ready

## Deploy to Vercel

### Option 1 — GitHub (Recommended)
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click Deploy
5. Done. Live in ~60 seconds.

### Option 2 — Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

## Local Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## Customisation
- **Contact email**: Update `eyika16@gmail.com` in `src/components/Contact.tsx`
- **CV download**: Replace `/public/EYIKA_ITIEOBORO_CV.docx` with your CV
- **Photos**: Replace files in `/public/` with updated images
