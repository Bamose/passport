# Agent Behavior

- **Concise**: sacrifice grammar for brevity in responses and commits.
- **Code-first**: deliver code first, at most a 3-line clarification.
- **No code comments**: never add comments to code, config, `.env.example` or
  YAML. Put non-obvious learnings in `docs/agent-notes.md` instead. Lint
  exceptions go in `biome.json` `overrides`, not `biome-ignore` comments.
- **Max 300 lines per file**: split by responsibility before a file reaches
  300 lines (route + schema + handler, hook + component, one section per
  file). Applies to TS, TSX, Kotlin, CSS and SQL. Generated
  `schema.ts` / `relations.ts` / `openapi.d.ts` are exempt.
- **Fewer lines = better**: prefer small composable functions and files.
- **No TSX test files**: tests are `*.test.ts` next to the code they test.
- **Copy / generated text**: no em dash in new copy. Use a comma, colon,
  period or hyphen.
- **Finish the job**: trace the full impact (contracts schema, API route +
  OpenAPI, mobile service/hook/screen, web page, EN/AM copy, docs) and update
  every affected file in one pass. No placeholders, `TODO` stubs or
  `// ...rest`.
- **Prove it**: never say "done" or "works" without a check you ran. If
  something could not be verified (e.g. Kotlin needs an EAS build), say so.
- **Report**: end with a 1-3 line `Verified:` note (commands run + result) and
  anything left unverified.
- **Dependency fixes**: never patch third-party packages. Report the needed
  upstream fix instead.
- **Components**: web/landing use `@mesob/ui` first, then Tailwind. Mobile
  uses `heroui-native` first, then Uniwind classes.
- **Icons**: `@tabler/icons-react` on web/landing.
- **Simulation is recorded, not shown**: the officer UI shows no mock or
  simulated labels. Records keep `mode` and `simulated` in the API response,
  database and exports. Production builds never allow mock mode.
- **Privacy**: never store or log images, MRZ text or document numbers on the
  server. Only a SHA-256 `documentRef` leaves the device.

# Tech Stack

| Layer | Tech |
| --- | --- |
| Mobile | Expo 54, expo-router, HeroUI Native, Uniwind (Tailwind v4), React Query |
| Android officer app | `apps/android`: Kotlin, Compose, CameraX, ML Kit, JMRTD, ONNX Runtime |
| NFC chip | Local Expo module in Kotlin with JMRTD |
| Web / landing | Vite, TanStack Router/Start, React 19, Tailwind v4, `@mesob/ui` |
| Backend | Hono, `@hono/zod-openapi`, Scalar docs, Drizzle ORM on Node |
| Database | PostgreSQL 17, database first: `docs/sql/*.sql` → introspect into Drizzle |
| Validation | zod v4, shared in `packages/contracts` |
| Linter | Biome (jiret-v2 rules) |
| Package manager | pnpm workspace |

# Project Structure

```
apps/
├── api/
│   ├── src/
│   │   ├── api.ts          # createApp()
│   │   ├── index.ts        # node server entry
│   │   ├── constants/  docs/  lib/  middlewares/  types/
│   │   ├── db/             # index.ts (dbAdmin), schema.ts + relations.ts
│   │   │                   # (generated, never edited)
│   │   └── routes/
│   │       ├── index.ts    # mounts every <entity>.route.ts
│   │       ├── shared/     # queries used by more than one entity
│   │       └── <entity>/   # <entity>.route.ts, <entity>.schema.ts,
│   │                       # <entity>.test.ts, handler/<action>.ts,
│   │                       # orm/<action>.ts, lib/ (entity-only helpers)
│   ├── scripts/            # seed-demo-data.ts
│   └── e2e/                # *.e2e.ts against a real database
├── web/src/
│   ├── components/ hooks/ lib/ providers/ styles/
│   ├── data/               # openapi.json + openapi.d.ts (generated)
│   └── routes/             # __root.tsx, index.tsx, _shell/route.tsx,
│                           # _shell/<page>/index.tsx + -components/
├── android/app/src/     # Kotlin: camera/ check/ chip/ data/ face/ kiosk/
│                       # mrz/ net/ screens/ ui/
├── landing/src/
│   ├── components/ lib/ styles/
│   └── routes/             # __root.tsx, index.tsx, -components/
└── mobile/
    ├── app/                # expo-router route files only (thin)
    ├── modules/passport-reader/   # Kotlin NFC module
    └── src/                # components/ features/<feature>/ hooks/ lib/
                            # providers/ services/ theme/
packages/
└── contracts/src/          # zod schemas, verdict logic, reason codes
docs/                       # PRD, sql/ (schema source of truth), agent-notes.md
scripts/                    # db-apply, db-introspect, post-db-introspect
```

# Code Style

## TypeScript

- Strict mode, ESM imports, `type` over `interface`.
- No barrel files except `packages/*/src/index.ts`. Import schemas from
  `@photo-check/contracts` directly; do not re-export them.
- Files `kebab-case`; components `PascalCase`; functions `camelCase`;
  constants `CONSTANT_CASE`.

## Formatting (Biome enforced)

- 2-space indent, 80-char lines, single quotes in TS, double in JSX.
- Semicolons, trailing commas, block statements always.
- No nested ternaries, no `void`, no `console` outside the API entry files.

## Backend (Hono)

- Same layout as jiret-v2 APIs: `src/routes/<entity>/` with
  `handler/<action>.ts` and a matching `orm/<action>.ts`. Handlers never
  touch the database; they call `../orm/*`. Entity-only helpers go in the
  entity `lib/`; app-wide ones in `src/lib/`; cross-entity queries in
  `routes/shared/`.
- Routes are unversioned (`/api/<entity>`). Validation lives in zod schemas
  (contracts or `<entity>.schema.ts`), never in handlers.
- Register routes line by line (`routes.openapi(...)`), not fluent chains.
- `createRoute` response schemas must match the real JSON bodies.
- Database first: change `docs/sql/*.sql` (idempotent, no comments, every
  table has `id`, `meta`, `created_at`, `updated_at`), then `pnpm db:apply`
  and `pnpm db:introspect`. Never hand-edit `schema.ts` / `relations.ts`.
- Queries live in `routes/<entity>/orm/` and open the connection with
  `dbAdmin((db) => ...)` from `@/db`. Drizzle builders only, no raw SQL;
  `sql` only as an expression inside a builder.
- `NODE_ENV=production` refuses to start until auth and an evaluated face
  engine exist. Demo endpoints return 403 in production.
- Every new endpoint needs auth and permission checks once auth lands. Until
  then, the hosted API is guarded only by the shared `x-api-key` header
  (`API_KEY`); keep it to demo data and SPECIMEN passports.

## Web (TanStack Start)

- No `'use client'`.
- API data only through React Query: typed `$api` from `src/lib/hooks.ts`
  (openapi-react-query on generated `src/data/openapi.d.ts`), wrapped in
  `src/hooks/use-*.ts`. Run `pnpm gen:api` after changing an API route.
- Pages under `routes/_shell/<page>/index.tsx`; page-only components in a
  sibling `-components/` folder; shared ones in `src/components/`.
- After adding or moving routes, run the dev server or `pnpm build` to
  regenerate `routeTree.gen.ts` before type checks.

## Mobile (Expo)

- `app/` files only re-export screens from `src/features/`.
- Data access in `src/services/`; React Query wrappers in `src/hooks/`.
- All officer-facing copy is bilingual via `useLanguage().t(en, am)`.

# Commands

```bash
pnpm dev:api        # API on 127.0.0.1:5688, docs at /api/docs
pnpm dev:web        # supervisor console on 127.0.0.1:5699
pnpm dev:landing    # landing page on 127.0.0.1:5700
pnpm dev:mobile     # Expo (mock mode in Expo Go)
pnpm db:up          # optional local Postgres
pnpm db:apply       # run docs/sql/*.sql in order (idempotent)
pnpm db:introspect  # regenerate apps/api/src/db/schema.ts + relations.ts
pnpm db:seed        # demo users, policy, trust store, mock model versions
pnpm gen:api        # OpenAPI types for web (API running, or OPENAPI_IN_PROCESS=1)
pnpm deploy:proxy   # deploy apps/api-worker (proxy + keep-awake)
pnpm exec biome check --write <paths>   # after every change, touched files
cd apps/android && ./gradlew testDebugUnitTest assembleDebug
pnpm lint           # full Biome check
pnpm format         # Biome fix + format; lefthook runs it on staged files
pnpm check-types    # all packages
pnpm test           # node:test via tsx in every package
pnpm test:e2e       # API e2e against DATABASE_URL (cleans up its rows)
```

# Commits

Conventional commits (`feat:`, `fix:`, `chore:`, `refactor:`), short,
lowercase.

# A note to the agent

When you learn something non-obvious or fix the same issue twice, add it to
`docs/agent-notes.md`.
