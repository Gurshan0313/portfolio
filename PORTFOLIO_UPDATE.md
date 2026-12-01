# Conversion upgrade: what changed

New: `lib/extras.ts`, `lib/validate.ts`, `components/Process.tsx`, `components/Pricing.tsx`, `app/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, `.env.example`
Changed: `components/{About,Contact,Projects,Hero,Nav,Footer}.tsx`, `app/{page,layout}.tsx`, `app/projects/[slug]/page.tsx`, `app/api/contact/route.ts`, `.gitignore`
Not touched: `lib/data.ts` (your real links and screenshots stay as they are).

Requirements: `lib/data.ts` must contain `liveUrl`, `repoUrl` and `screenshots` for each project (from the data.ts I gave earlier).

Contact form: set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `.env.local` and in Vercel (then redeploy). Without them the form shows an error instead of pretending to send.
Portrait: save a photo as `public/portrait.jpg` (or .webp/.png). About facts: edit the `FACTS` list in `components/About.tsx`.
