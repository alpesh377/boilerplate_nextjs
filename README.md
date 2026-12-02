# Next.js 16 Production Boilerplate

A reusable, feature-based Next.js App Router frontend starter built for starting new projects quickly with strict TypeScript, design tokens, and a complete client/server state, forms, and auth scaffolding stack.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript (`strict: true`)
- **Styling & Theming:** Tailwind CSS v4 + semantic CSS custom properties (`app/globals.css`) + `next-themes`
- **UI Primitives:** `shadcn/ui` (CLI-installed in `components/ui/`) + `lucide-react` + `sonner`
- **Client State:** Zustand (`hooks/use-app-store.ts`, `features/*/slices/`)
- **HTTP & Server State:** Axios (`services/api-client.ts`) + TanStack Query (`services/query-client.ts`, `hooks/use-api.ts`)
- **Forms & Validation:** React Hook Form + Zod (`components/forms/`, `utils/validation-schemas.ts`)
- **Frontend Auth Scaffolding:** `proxy.ts` optimistic route guard, `AuthSessionBridge` single-flight 401 refresh queue, Zustand auth store, TanStack Query auth hooks, `(auth)` & `(protected)` route groups, and `RoleGuard`

## Folder Structure

```text
├── proxy.ts            # Next.js 16 optimistic auth route guard
├── app/                # App Router pages, (auth) & (protected) route groups, globals.css, error/loading boundaries
├── components/
│   ├── ui/             # shadcn/ui primitives (add more with `npx shadcn@latest add <name>`)
│   ├── providers/      # ThemeProvider, QueryProvider, AppProviders
│   ├── forms/          # Reusable React Hook Form + Zod field wrappers & SubmitButton
│   └── common/         # ThemeToggle, PageHeader, ConfirmDialog, DataStateBoundary, ErrorBoundary
├── features/
│   ├── auth/           # Reusable frontend auth config, schemas, service, Zustand store, hooks & UI
│   └── starter-demo/   # Removable starter showcase
├── hooks/              # Global custom hooks & global Zustand store
├── services/           # Axios client (with 401 refresh queue), TanStack QueryClient, QUERY_KEYS
├── types/              # Shared TypeScript interfaces & utility types
└── utils/              # Zod env config, error normalizer, formatters, reusable schemas, cn
```

## Getting Started

1. Copy `.env.example` to `.env.local` and point `NEXT_PUBLIC_API_URL` to your backend API:

   ```bash
   cp .env.example .env.local
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Customize auth endpoints, routes, cookie name, and roles in `features/auth/config/auth-config.ts`, and adapt response shapes if needed in `features/auth/services/auth-service.ts`.

4. Add additional `shadcn/ui` components via CLI:

   ```bash
   npx shadcn@latest add <component-name>
   ```

5. When starting a real project, delete `features/starter-demo/` and `app/api/demo/` if not needed, then replace `app/page.tsx` with your landing page.

## Verification Scripts

```bash
npx tsc --noEmit
npm run lint
npm run build
```
