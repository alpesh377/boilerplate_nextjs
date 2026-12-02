# Next.js 16 Production Boilerplate

A reusable, feature-based Next.js App Router starter built for starting new projects quickly with strict TypeScript, design tokens, and a complete client/server state + forms stack.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript (`strict: true`)
- **Styling & Theming:** Tailwind CSS v4 + semantic CSS custom properties (`app/globals.css`) + `next-themes`
- **UI Primitives:** `shadcn/ui` (CLI-installed in `components/ui/`) + `lucide-react` + `sonner`
- **Client State:** Zustand (`hooks/use-app-store.ts`, `features/*/slices/`)
- **HTTP & Server State:** Axios (`services/api-client.ts`) + TanStack Query (`services/query-client.ts`, `hooks/use-api.ts`)
- **Forms & Validation:** React Hook Form + Zod (`components/forms/`, `utils/validation-schemas.ts`)

## Folder Structure

```text
├── app/                # App Router pages, layouts, globals.css, API routes, error/loading boundaries
├── components/
│   ├── ui/             # shadcn/ui primitives (add more with `npx shadcn@latest add <name>`)
│   ├── providers/      # ThemeProvider, QueryProvider, AppProviders
│   ├── forms/          # Reusable React Hook Form + Zod field wrappers & SubmitButton
│   └── common/         # ThemeToggle, PageHeader, ConfirmDialog, DataStateBoundary, ErrorBoundary
├── features/           # Feature modules (components, hooks, schemas, slices)
├── hooks/              # Global custom hooks & global Zustand store
├── services/           # Axios client, TanStack QueryClient, centralized QUERY_KEYS
├── types/              # Shared TypeScript interfaces & utility types
└── utils/              # Zod env config, error normalizer, formatters, reusable schemas, cn
```

## Getting Started

1. Copy `.env.example` to `.env.local` if you need custom environment values:

   ```bash
   cp .env.example .env.local
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Add additional `shadcn/ui` components via CLI:

   ```bash
   npx shadcn@latest add <component-name>
   ```

4. When starting a real project, delete `features/starter-demo/` and `app/api/demo/`, then replace `app/page.tsx` with your landing or dashboard page.

## Verification Scripts

```bash
npx tsc --noEmit
npm run lint
npm run build
```
