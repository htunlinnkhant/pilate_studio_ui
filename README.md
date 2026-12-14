# Ellebarre Pilates Studio: website preview

The public website (Home, About, Classes, Packages, Gallery, Contact) of the Ellebarre Pilates Studio
Management System, for client review. Informational only: no sign-in, booking, payment or forms.

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run check:site   # production build and the automated site check
```

## Content
Every text, number and photo comes from `src/content/` and `src/lib/images.ts`. Anything the studio has not
supplied yet is shown as "To be supplied: …". The photos are temporary stock images (credits in
`public/images/stock/CREDITS.md`). Search engines are blocked unless `NEXT_PUBLIC_ALLOW_INDEXING=true`.

## Deploy (Vercel)
Import the repository at vercel.com/new. The defaults are correct (Next.js, root folder). No environment
variables are needed.
