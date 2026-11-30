# MentorLagbe Client

Frontend for **MentorLagbe – Smart Tuition & Mentorship Platform**.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui, Lucide, Sonner, and BetterAuth.

## Getting started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open http://localhost:3000.

## Scripts

```bash
npm run dev        # development server
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm start          # production server
```

## Environment

Copy `.env.local.example` to `.env.local` and fill in the public values. Never put Stripe secret keys, MongoDB credentials, or JWT secrets in frontend environment variables.

## Structure

- `src/app` — App Router routes and global route states
- `src/components` — shared, layout, and shadcn/ui components
- `src/features` — feature modules (auth, tuitions, applications, payments, bookmarks, profile)
- `src/lib` — shared libraries and the BetterAuth client
- `src/services` — typed HTTP client
- `src/hooks`, `src/types`, `src/utils` — cross-cutting helpers
