# Gurshan Sekhon: Portfolio

Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, Lucide.

## Setup
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Replace placeholders
Edit `lib/data.ts`: `SITE.email`, `SITE.linkedin`, `SITE.github`, `SITE.url`. Project text and case studies live in the same file (`PROJECTS`). Swap `ProjectVisual` for real screenshots (use `next/image`) when available. Placeholder outcome text is marked `[Placeholder]`.

## Contact form
Form UI: `components/Contact.tsx`. Backend: `app/api/contact/route.ts`. Currently it validates and logs. Add your provider at the marked `BACKEND INTEGRATION POINT` (e.g. Resend with `RESEND_API_KEY` in `.env.local`).

## Deploy (Vercel)
Push to GitHub, import the repo in Vercel, add env vars, deploy. Set `SITE.url` to your domain.
