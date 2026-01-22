# AGENTS.md

Repository context for agentic contributors.

## Project overview
- Next.js App Router app in `src/app`.
- React 19 + TypeScript (strict) with path alias `@/*` -> `src/*`.
- Styling via Tailwind CSS v4 and shadcn-style UI primitives in `src/components/ui`.
- Tests run with Vitest + Testing Library (`jsdom` env).

## Setup
- Install deps: `npm install`.
- Dev server: `npm run dev` (http://localhost:3000).

## Build and lint
- Production build: `npm run build`.
- Start built app: `npm run start`.
- Lint: `npm run lint` (eslint-config-next core-web-vitals + TS).
- Typecheck (optional): `npx tsc --noEmit`.

## Tests
- All tests: `npm run test`.
- Watch mode: `npm run test:watch`.
- Single test file: `npm run test -- src/app/page.test.tsx`.
- Single test by name: `npm run test -- -t "test name"`.
- Debug failing tests: `npm run test -- --runInBand` (Vitest supports this flag).

## Code style essentials
- Language: TypeScript for all new code; keep `strict` types enabled.
- React: function components, hooks; use `"use client"` in client components.
- Imports: prefer type-only imports (`import type { ... }`) for types.
- Import order:
  1. React / Next imports.
  2. Third-party packages.
  3. Internal modules via `@/` alias.
  4. Relative imports.
  5. Styles (`./globals.css`).
- Keep one blank line between import groups.

## Formatting and conventions
- Use double quotes for strings in TS/TSX.
- Match the local file style:
  - `src/app` uses semicolons and slightly longer lines.
  - `src/components/ui` uses no semicolons (shadcn defaults).
- Use trailing commas in multiline objects/arrays where already present.
- Indentation is 2 spaces.
- Prefer `const` and `readonly` where applicable.
- Avoid unnecessary comments; only clarify non-obvious logic.

## Naming
- Components: `PascalCase` (files and exports).
- Hooks: `useX` prefix.
- Utility functions: `camelCase` with clear verbs.
- Test files: `*.test.tsx` under `src`.

## React and Next.js patterns
- Use `React` namespace imports (`import * as React from "react"`) to match existing UI components.
- App Router pages live in `src/app/*/page.tsx`.
- Layouts live in `src/app/*/layout.tsx`.
- Prefer server components by default; add `"use client"` only when needed.
- For client components, keep state/effects localized and clean up in `useEffect`.

## Styling guidelines
- Tailwind utilities are the default for layout and styling.
- Use `cn` from `@/lib/utils` to merge conditional class names.
- Preserve `data-slot` attributes in UI primitives for consistency.
- Keep class lists readable; split long lists across lines using `cn`.
- Use design tokens defined in `globals.css` (colors, radius, etc.).

## Types and data modeling
- Prefer explicit types for state (`useState<Type>` when inference is unclear).
- Use discriminated unions for UI state (e.g., `"idle" | "running" | "done"`).
- Avoid `any`; prefer `unknown` with narrowing.

## Error handling
- For async actions, wrap with `try/catch` and surface user-safe messages.
- Do not swallow errors silently; log or rethrow when appropriate.
- Guard side effects (check state before running timers, intervals, etc.).

## Testing conventions
- Use Testing Library queries (`getByRole`, `getByText`) over test IDs.
- `src/test/setup.ts` already registers jest-dom matchers.
- Prefer `user-event` for interactions.
- Keep tests focused on user behavior rather than implementation.

## File organization
- `src/app`: routes and layout.
- `src/components`: feature components.
- `src/components/ui`: reusable UI primitives (shadcn style).
- `src/lib`: utilities (`cn` for class merging).
- `src/test`: shared test setup.

## Linting notes
- ESLint ignores `.next/**`, `out/**`, `build/**`, `next-env.d.ts`.
- Run lint before pushing when touching UI or pages.

## Cursor / Copilot rules
- No Cursor rules found (`.cursor/rules/` or `.cursorrules`).
- No Copilot instructions found (`.github/copilot-instructions.md`).

## Change hygiene for agents
- Do not edit files under `.next/` (build artifacts).
- Keep diffs minimal and scoped to the task.
- If you add new commands or scripts, update this file.
