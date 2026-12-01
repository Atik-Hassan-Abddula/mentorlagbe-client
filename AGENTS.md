<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Commands
- Use npm (`package-lock.json` v3): `npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.
- No test or format scripts exist. Verify with `npm run lint`, then `npm run typecheck`, then `npm run build`; the build also runs TypeScript and prerendering.
- Set up with `npm install`, then copy `.env.local.example` to `.env.local`. Keep only `NEXT_PUBLIC_*` values here; backend secrets never belong in this client.

## Architecture
- Frontend-only: no API routes, server actions, or server-side data layer. Backend calls go directly to the external API at `NEXT_PUBLIC_API_URL` (unset means same-origin paths, which this repo does not serve).
- `src/services/api.ts` is the typed backend helper: `apiRequest<T>()` JSON-encodes `body`, throws `ApiError` with `status`, and returns `undefined` for 204. `src/lib/auth-client.ts` points BetterAuth at `${NEXT_PUBLIC_API_URL}/api/auth` (fallback `/api/auth`).
- Routes live in `src/app`; `(public)`, `(auth)`, `dashboard`, and `payment` are empty `.gitkeep` scaffolds. Put feature modules in `src/features/<feature>` rather than route folders; shared UI goes in `src/components/{ui,layout,shared}`.
- TypeScript is strict and `@/*` maps to `src/*`. Keep TypeScript on 6.0.x: the installed typescript-eslint 8.74 (via eslint-config-next 16.4.6) supports `<6.1.0`.

## UI
- Tailwind 4 is compiled by the `@tailwindcss/turbopack` loader in `next.config.ts`; there is no `postcss.config.*` or Tailwind config. Don't replace this with the docs' `@tailwindcss/postcss` setup.
- `src/app/globals.css` imports `shadcn/tailwind.css`, so `shadcn` must stay a dependency. shadcn/ui is configured in `components.json` (`radix-nova`, CSS variables, `@/components/ui`); add primitives with `npx shadcn add <component>`, don't re-initialize.
- `@/lib/utils` re-exports `cn` from the `cn` package (drop-in clsx + tailwind-merge); don't replace it with clsx/tailwind-merge.
- Sonner's `<Toaster />` is mounted once in the root layout via `src/components/ui/sonner.tsx`; import `toast` from `sonner`, don't add another toaster.

## Next.js 16
- `next.config.ts` enables `cacheComponents` + `partialPrefetching`, `reactCompiler`, and `experimental.agentFeedback`.
- Cache Components makes reads dynamic by default: wrap uncached reads in `<Suspense>` or mark them `"use cache"`. Don't export `runtime`, `dynamic`, `dynamicParams`, `revalidate`, or `fetchCache` from route files.
- In pages/layouts, `params` and `searchParams` are Promises; await them (or use React's `use()`). `error.tsx` receives `retry()`; prefer it (it re-fetches) over `reset()` (it only clears error state). `middleware.ts` is deprecated in favor of `proxy.ts`.
- Links prefetch a shared App Shell; `<Link prefetch={true}>` also resolves URL-specific data.
- `next dev` rewrites the managed block(s) in this file; preserve them. Version-matched docs are in `node_modules/next/dist/docs/`, especially `01-app/03-api-reference/05-config/01-next-config-js/{cacheComponents,partialPrefetching,reactCompiler,agentFeedback}.md` and `01-app/03-api-reference/03-file-conventions/{error,proxy}.md`.
