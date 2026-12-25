# Photo Check

Real-time passport photo verification for TOPPAN Security Ethiopia's KAMA
Challenge 03, *"Fake passport photos caught in real time"*. This prototype
demonstrates an officer-assisted check of a passport chip, printed portrait and
traveller. Face match and liveness run on real on-premise ONNX models; morph
is reported as not checked until an approved model exists. Chip reading has
not yet been validated on a device and the issuer trust store is empty. The
officer always makes the decision.

Research and strategy live in [`reports/`](reports/) and
[`research_notes/`](research_notes/). Agent rules and folder conventions are in
[`AGENTS.md`](AGENTS.md); non-obvious decisions are in
[`docs/agent-notes.md`](docs/agent-notes.md).

## Layout

| Path | What | Stack (same as jiret-v2) |
| --- | --- | --- |
| `apps/mobile` | Officer app | Expo 54, expo-router, HeroUI Native, Uniwind (Tailwind v4), React Query |
| `apps/mobile/modules/passport-reader` | NFC chip reader (Android) | Local Expo module in Kotlin with JMRTD |
| `apps/android` | Native officer app with kiosk lock ([README](apps/android/README.md)) | Kotlin, Jetpack Compose, CameraX, ML Kit, JMRTD, ONNX Runtime |
| `apps/api` | Face scoring + audit log API | Hono, `@hono/zod-openapi`, Scalar docs, Drizzle, PostgreSQL |
| `apps/api-worker` | Cloudflare Worker: custom domain proxy to the hosted API | Wrangler |
| `apps/web` | Supervisor console | TanStack Start, Vite, Tailwind v4, `@mesob/ui`, React Query |
| `apps/landing` | Enterprise product landing page | React, Vite, Mesob UI |
| `packages/contracts` | Shared schemas, verdict logic, bilingual reason codes | Zod v4 |
| `infra/compose.yaml` | Local PostgreSQL (optional) | Docker |

The API runs on Node. No auth or evaluated biometric engine exists yet;
`NODE_ENV=production` refuses to start the API. The demonstration deployment
does not provide pilot security or establish where data is hosted.

## How a check works

1. **MRZ** → the key that opens the chip (manual entry now; OCR is a TODO).
2. **Chip** → prototype PACE/BAC, DG1/DG2/SOD reading and passive-authentication
   checks; these require target-device validation and an approved trust policy.
   Can't read it → *continue without chip*.
3. **Data page photo** and 4. **live face** → sent to the API.
5. **Result** → `evaluateCheck` (in `packages/contracts`) combines chip status
   and simulated scores into advisory lights and reasons. A demonstration
   outcome is recorded locally; synchronization depends on connectivity.
   The hash chain does not protect against all changes or record deletion.

The following are intended evaluation scenarios, not demonstrated detection:

| Scenario | Intended signal |
| --- | --- |
| Photo swap on the printed page | Printed ↔ chip mismatch |
| Impostor with someone's passport | Chip ↔ live mismatch |
| Edited chip data | Passive Authentication fails |
| Morph enrolled at issuance | Differential morph score (advisory) |
| Old passport / no chip | Flagged: *no trusted reference* |

## Run it

Requires Node 22+ and pnpm 10.

```bash
pnpm install
```

```bash
pnpm dev:api
```

```bash
pnpm dev:web
```

```bash
pnpm dev:landing
```

- API: http://127.0.0.1:5688, docs at `/api/docs`. Checks need PostgreSQL:
  `pnpm db:up` (or any PostgreSQL 17), copy `apps/api/.env.example` to
  `apps/api/.env`, then `pnpm db:apply` and `pnpm db:seed`. The schema lives
  in `docs/sql/`; `pnpm db:introspect` regenerates the Drizzle schema.
- Web: http://127.0.0.1:5699
- Landing: see the URL printed by `pnpm dev:landing`.

### Mobile

**Face engine models:** download once (about 40 MB, SHA-256 checked) before
starting the API:

```bash
pnpm --filter @photo-check/api models:download
```

**Developer mock (Expo Go only):** Expo Go has no NFC or OCR module. Set
`EXPO_PUBLIC_MOCK_HARDWARE=true` to use the specimen reader and mock scores;
without it the app always uses the real scanner, chip reader and engine.

The API still serves a simulated specimen-reference lookup
(`/api/demo-references`, `SPECIMEN-001` or `SPECIMEN-002`, 403 in production).
It is not shown in the officer app. Use specimen data for demonstrations.

The supervisor dashboard can export a prototype aggregate CSV covering
completed records received by the server. Pending device records and failed
attempts are not included, and accuracy statistics require a separately
approved specimen protocol and ground truth.

```bash
pnpm dev:mobile
```

**Real chip reading (Android, NFC phone):** needs a development build. This Mac
has no Java/Android SDK, so build in the cloud with EAS:

```bash
cd apps/mobile && npx eas-cli build --platform android --profile development
```

Install the APK, run `pnpm dev:mobile`, and set `EXPO_PUBLIC_API_URL` in
`apps/mobile/.env` to your laptop's LAN IP (e.g. `http://192.168.1.20:5688`),
and start the API with `API_HOST=0.0.0.0`.

For a standalone APK that talks to the hosted API:

```bash
cd apps/mobile && npx eas-cli build --platform android --profile preview
```

The preview profile uses `https://photo-check-api.mela-create.com`; the API key
comes from the EAS `preview` environment variable `EXPO_PUBLIC_API_KEY`.

### Deploy the API (Render + Cloudflare)

The Node API runs as a Docker web service on Render (free plan, 0.1 CPU /
512 MB; the API uses about 270 MB). Render builds `apps/api/Dockerfile` from
this repo with the repo root as build context and redeploys on every push to
`main`. `apps/api-worker` is a free Cloudflare Worker that owns
`photo-check-api.mela-create.com`, forwards every request to the Render URL in
its `ORIGIN_URL` var, and pings `/api/health` every 10 minutes so the free
instance does not sleep.

```bash
pnpm deploy:proxy
```

Render environment: `DATABASE_URL` and `API_KEY` (secrets),
`PUBLIC_URL=https://photo-check-api.mela-create.com`. Health check path
`/api/health`. Every `/api/*` request except docs and health needs the
`x-api-key` header when `API_KEY` is set. The service runs with
`NODE_ENV=staging`.

## What is real and what is a stub

| Piece | State |
| --- | --- |
| MRZ parsing + ICAO check digits | Real |
| Chip read, PACE/BAC, DG1/DG2/SOD, Passive Authentication | Written (JMRTD 0.7.18, same as `tananaev/passport-reader`); **not yet run on a device** |
| CSCA trust store | Empty — get Ethiopia's CSCA from TOPPAN/ICS (`services/passport-reader.ts`) |
| Active Authentication (anti-clone) | Detected, not verified (`ChipReader.kt`; see `docs/agent-notes.md`) |
| Face match | Real: YuNet 2023mar detect, SFace 2021dec embed on `onnxruntime-node` (`apps/api/src/lib/face-engine/`) |
| Liveness | Real: MiniFASNetV2 single-frame passive check on the live photo |
| Morph detection | Not checked: no approved model. Reported as `not_checked`, never a fake score |
| Thresholds | Placeholders in `packages/contracts/src/verdict.ts` — calibrate on TOPPAN specimens |
| Amharic reason texts | Draft — have a native speaker review |
| MRZ OCR | Real: ML Kit text recognition (needs a development build) |

## Rules

- Never alter a real passport. Use mock data pages marked **SPECIMEN**.
- Only photograph people who consented. No images are stored by the API.
- Don't upload this code to KAMA: its Terms treat submissions as non-confidential.
- Research models (InsightFace etc.) are non-commercial: benchmark only.

## Checks

```bash
pnpm check-types
```

```bash
pnpm lint
```

```bash
pnpm test
```

```bash
pnpm test:e2e
```
