# Agent notes

Non-obvious learnings. Code has no comments: put the "why" here.

## Verdict and trust (`packages/contracts`)

- Chip signature status: `verified` = hashes match and signer chains to a
  trusted CSCA. `signed-unanchored` = hashes and signature valid but CSCA not
  in the trust store. `failed` = data altered. `not-read` = no chip / unread.
- Trust anchor `issuer-record` = enrolment photo from the issuer (pilot:
  mocked ICS lookup only).
- Verdict is `clear` or `review`, never reject. Officer always decides.
- Without a usable chip only printed-vs-live remains, and it cannot catch a
  swap: the swapped-in photo matches the person carrying it. Hence
  `NO_TRUSTED_REFERENCE`.
- A missing score is `COMPARISON_UNAVAILABLE` (amber), never a silent pass.
- Morph never blocks. `silent` records the score only (NIST advice: run
  silently before showing). `advisory` can turn the light amber, never red.
- Thresholds in `verdict.ts` are placeholders. Calibrate on TOPPAN genuine
  specimens during the pilot and freeze before testing.
- Score legs: printed vs chip = swapped printed photo. Chip vs live =
  impostor. Liveness = photo or screen attack. Differential morph = chip vs
  live embeddings. Single-image morph = chip only, advisory.
- Audit record is image-free. Document number leaves the device only as
  SHA-256 of `issuingState:documentNumber`.

## Face engine (`apps/api/src/lib/face-engine/`)

Real by default (`onnx-yunet2023mar-sface2021dec-fasv2`); `FACE_ENGINE=mock`
selects the pseudo-random mock (unit tests only). Models live in
`apps/api/models/` (gitignored): `pnpm --filter @photo-check/api
models:download`. Missing models return 503, undecodable photos 422.

1. Decode (sharp, EXIF rotate, max side 1280). DG2 JPEG 2000 goes through
   `@cornerstonejs/codec-openjpeg` (sharp prebuilt has no jp2k) and is
   returned re-encoded as `chipPortraitJpeg`.
2. YuNet: letterbox to 640, BGR 0-255. Largest face after NMS wins (the
   printed page also has a small ghost portrait).
3. SFace: 5-point similarity align to 112x112 RGB, cosine of L2 vectors.
   Score = clamp(cos / 0.8): OpenCV's same-person cosine 0.363 maps to 0.45.
4. MiniFASNetV2 on the live photo: 2.7x crop, 80x80 BGR, softmax class 1.
5. Morph: no approved model, scores null, light grey, row `not_checked`.
   `findCheckReferences` treats the morph model row as optional.
6. No face found in a photo: that leg is null (COMPARISON_UNAVAILABLE).

Measured Dec 2026 on public-domain portraits (Intel i7 Mac): same person
0.87-0.91, different people 0.13-0.22, p50 146 ms, p95 177 ms per check.
onnxruntime-node is pinned to 1.23.2: 1.24+ ships no darwin x64 binary.

InsightFace / AdaFace / LVFace weights are non-commercial: benchmark only.

## API

- `NODE_ENV=production` refuses to start: no auth and no evaluated engine.
- Demo specimen endpoints return 403 in production and only accept
  `SPECIMEN-*` ids. The dataset is fixed and separate from the audit store.
- Without `DATABASE_URL` checks and devices return 503; health reports
  `not_configured`. Unit tests force `DATABASE_URL=''`; `pnpm test:e2e`
  runs against the real database with a fresh device id and deletes its rows.
- Check create is idempotent on `clientId`: same canonical request hash
  returns 200 `duplicate: true`, a different body returns 409.
- Routes are unversioned (`/api/checks`, not `/api/v1/checks`).
- Request rules live in zod, not handlers. `createCheckSchema` refines
  `checkFieldsSchema`: it recomputes `evaluateCheck` with the default
  thresholds and rejects differing lights, reasons or verdict; an override
  (decision differs from advisory) needs an approved `overrideReasonCode`.
  Failures are 400 with zod `issues` (path `verdict` / `overrideReasonCode`).
  Zod v4 cannot `.extend()` a refined object: extend `checkFieldsSchema`.
- Scores, `documentRef` and `issuingState` are validated but never stored.
  Per-leg outcomes go to `check_results` (green passed, red failed, amber
  unavailable, grey not_checked; morph amber = failed `MORPH_SUSPECTED`).
- `mode` is `demonstration` when any registered model version is simulated.
  Unknown engine versions are rejected: register them in `model_versions`.
- The audit chain is server-ordered per device: `sequence_no` = last + 1,
  `previous_hash` = last server event hash. The phone's own `prevHash` is
  kept in `meta.clientPreviousHash`; a mismatch is shown as a chain gap
  (records the server has not received) instead of blocking sync.
- The server cannot recompute the phone hash: it covers the phone's key
  order, which zod parsing does not keep.
- Operator is the seeded `prototype/demo-officer` until auth exists. Device
  self-enrolment (`POST /api/devices`) is demonstration only, 403 in
  production; checks require an active device.

## Database (`docs/sql`)

- SQL files are the source of truth, applied in order by `db:apply` and
  introspected into Drizzle (`casing: camel`). As in jiret-v2 the DB scripts
  live in the root `scripts/` and run from `apps/api`: `postdb:introspect`
  deletes generated SQL and `meta/` and strips generated comments.
- Root `scripts/db-apply.mjs` resolves `pg` from the calling package
  (`createRequire`), since only `apps/api` installs it.
- `dbAdmin` mirrors jiret's name and callback shape but reuses one `pg` Pool
  (Node, not Workers). Scripts and e2e call `closeDb()` to exit cleanly.
- `docs/photo-check-pilot-schema.sql` is the original design draft with its
  rationale; `docs/sql` is what runs.
- Hashes are lowercase hex `text` with a CHECK, not `bytea`, so introspection
  needs no custom types.
- `gen_random_uuid()` ids: PostgreSQL 17 has no `uuidv7()`.
- Constraints encode the trust rules: a `clear` advisory needs a verified
  chip reference with no failed signature or clone; a verified signature
  needs a trust store version; `pilot` mode can never be simulated.
- `audit_checkpoints` reference `(device_id, sequence_no, event_hash)` so an
  external receipt pins an exact event. Not written yet.
- The demo trust store `demo-empty-0` has no anchors: a mock chip marked
  `verified` is simulated, and the record says so (`mode`, `simulated`).
- The Neon dev database is in us-east-1: development only, not a place for
  pilot data. From Addis one query round trip is ~210-240 ms and a new
  connection ~1.9 s, so latency is round trips x RTT, not our code. Colocate
  the API with the database before measuring real latency.
- `pg` Pool keeps idle connections 5 min (default 10 s made every request
  after a pause pay the 1.9 s connect) and ignores idle client errors: Neon
  drops idle connections and an unhandled pool `error` kills Node. The entry
  pings the database on boot to warm one connection.
- Check create: client-id, device and reference lookups run in parallel and
  references (policy, trust store, operator, model versions) are cached
  5 min. The transaction is still 7 sequential round trips.

## Mobile

- Mock hardware is opt-in only (`EXPO_PUBLIC_MOCK_HARDWARE=true`, never in
  production). Without it a missing NFC or OCR module is reported as
  unavailable; the officer continues by hand or without the chip.
- Development builds without `EXPO_PUBLIC_API_URL` call the API on the Metro
  host (`hostUri`) at port 5688, so the iOS simulator uses 127.0.0.1.
- `heroui-native` is pinned to 1.0.11. 1.1.x calls `isRNRuntime` from
  react-native-worklets, which Expo 54's worklets 0.5.1 lacks (toast crashes
  with "isRNRuntime is not a function"). Upstream peer range bug; unpin after
  the Expo SDK upgrade.
- Android emulator reaches the host at `10.0.2.2`. A phone on Wi-Fi needs the
  laptop LAN IP in `EXPO_PUBLIC_API_URL` and `API_HOST=0.0.0.0`.
  `usesCleartextTraffic` allows plain HTTP on the LAN.
- CSCA trust store is empty. Ethiopia joined the ICAO PKD on 1 Nov 2024; ask
  TOPPAN/ICS for the CSCA and test-key specimens.
- JMRTD needs the full Bouncy Castle (spongy) provider for PACE and brainpool
  curves. PACE falls back to BAC when EF.CardAccess is missing or PACE fails.
- A signature under a supplied key is not trust. Conservative certificate
  checks run before accepting an anchor. Issuer policy, revocation and
  trust-store lifecycle still need to be supplied for a pilot.
- Active Authentication is detected (DG15) but its response is not verified
  yet (ISO 9796-2 / ECDSA).
- MRZ is typed by hand. Next: on-device OCR (ML Kit text recognition), manual
  entry stays as fallback.
- Session `revision` changes whenever evidence is replaced so a previous
  result is invalidated. Only cache files under the app cache dir are
  deleted, never an arbitrary URI; cleanup failure never blocks reset.
- Demo reference card is isolated: results never enter the check or audit.

## Mobile audit log

- Two checksummed snapshot slots. Only the inactive slot is replaced, so an
  interrupted write leaves the last committed snapshot intact. Invalid
  committed slots fail closed; equal revisions are a conflict.
- `File.move` mutates the source URI: build a fresh `File` per write.
- All read-modify-write runs through one queue; otherwise a sync ack can
  overwrite a record appended at the same time. A failed write never blocks
  the queue.
- Capacity limits block new checks; no record is ever dropped.
- The hash chain covers everything except the hashes. It detects some edits
  but not a rewritten or truncated log.
- Sync failure is non-fatal. Pending records retry with their original
  client ids; concurrent callers share one run; a run stops early when the
  service is down. A 4xx rejection is counted and skipped so one bad record
  never blocks the rest. Simulated records sync only when demo mode is
  allowed; the server stores them as `demonstration`.
- The phone enrols its device id once per app run before syncing.
- Recording a decision never waits for the network: the record is appended
  locally and `syncPendingChecks` runs in the background. A sync requested
  during a run is queued once, so the new record uploads right after.
  Acks are written every 10 uploads, not per record (each ack rewrites the
  whole snapshot); a crash re-uploads as idempotent duplicates.
- Sync with nothing pending skips the chain hash pass (the 30 s timer would
  otherwise hash the whole log every tick).
- Verify retries once, only on network, timeout, 5xx, 408 or 429. React
  Query's default 3 retries with a 15 s timeout meant ~1 min before an
  error and up to 4 uploads of both photos.
- With mock hardware only `/api/verify` is skipped (local mock scores).
  Device enrolment and check sync still call the API. API error bodies
  (`{ error }`) become the officer-facing message.

## Web reporting

- Aggregates only server-received records; never exports individual rows or
  identifiers. Engine versions are exported only when they look like
  machine tokens and do not equal an identifier.
- Nearest-rank percentiles (defined for a single record).
- CSV cells starting with `= + - @` are prefixed with `'`: spreadsheets run
  formulas even in quoted cells.
- Paged reads retry when the total changes or a duplicate/missing record
  appears, so the set is consistent.

## Web management (`apps/web`)

- Sidebar shell (`@mesob/ui` Sidebar): Overview, Checks, Audit log, Devices,
  Users, Face engines, Policy, Trust store. The default menu button variant
  tints every item; `app-sidebar.tsx` overrides it so only the active page is
  highlighted.
- Access gate: the hosted console is built without `VITE_API_KEY`. It probes
  `GET /api/users` without a key; a 401 shows the sign-in form, which keeps
  the key in `sessionStorage` (this tab only). Any later 401 clears it. A
  local API with no `API_KEY` skips the form.
- The API key is still only a shared speed bump: anyone with it can manage
  users and devices. Real auth and per-role permissions are needed before a
  pilot.
- Approvals and role grants are recorded as the seeded `demo-admin` until
  auth exists. The seeded `demo-admin` / `demo-officer` are system accounts:
  status and roles are fixed (suspending them would break check recording).
- Revoked users and devices are final (409). A suspended or revoked device
  gets 403 on check create, so suspending a lost phone takes effect at once.
- Simulated model, policy or trust store versions can never be approved
  (409); approval sets `approved_by` / `approved_at` once.
- Management e2e (`apps/api/e2e/management.e2e.ts`) writes to the real
  database and deletes its user and device afterwards.

## Web API client

- Same as jiret-v2: `pnpm gen:api` (root `scripts/generate-api.mjs web`)
  downloads `/api/openapi.json` from the running API (`OPENAPI_URL`, default
  127.0.0.1:5688) or, with `OPENAPI_IN_PROCESS=1`, builds it with
  `getOpenAPIDocument` without a server. `openapi-typescript` writes
  `apps/web/src/data/openapi.d.ts`. Rerun after any API route change.
- `$api` (`openapi-react-query`) lives in `src/lib/hooks.ts`; every page
  reads data through `src/hooks/use-*.ts`, never `fetch` or inline
  `useQuery`.
- openapi-fetch returns API errors as the `{ error }` body, not an `Error`:
  read them with `errorMessage()`. The QueryClient only retries thrown
  `Error`s (network failures), so a 404 shows at once.
- Theme: `ThemeSwitch` (System / Light / Dark) in the header, default
  System, saved by the `@mesob/ui` ThemeProvider in localStorage. The mesob
  `ThemeToggle` only flips light and dark, so it is not used.
- Brand (user choice): emerald `#047857`, dark tint `#6EE7B7`, clean
  minimal style. One source per app: web `themeConfig.color`, landing
  `--primary`, mobile `--accent` in `global.css`. Success is also green,
  so pass states always pair a check icon with a text label.
- After adding a dependency, restart `pnpm dev:web`: Vite re-optimises deps
  and the open page can load two React copies (`useContext` of null).

## Android officer app (`apps/android`)

- `check/Evaluate.kt` and `check/Reasons.kt` mirror `packages/contracts`
  (`verdict.ts`, `reason-codes.ts`). The API recomputes the verdict and
  rejects a mismatch, so change both sides together.
- `unverifiable` signature: the chip was read but its signature could not be
  checked (unknown algorithm, unreadable SOD). Amber, no trust anchor, face
  legs still compared. The API stores it as `chip_signature_status =
  not_checked` with `chip_read_status = read`, so no SQL change.
- PSS parameters come from the SOD. The Expo module still hardcodes SHA-256
  and reports exceptions as "failed".
- Active Authentication is verified in our code. Chip Authentication runs
  last, because it replaces the secure channel; a failure there means "not
  checked", never "failed".
- BouncyCastle sits at provider position 1. Keystore keys still work because
  the provider is chosen when the key is given.
- ONNX Runtime 1.32 starts telemetry through a ContentProvider. The manifest
  removes it, and also the ML Kit datatransport services ("Transport backend
  'cct' is not registered" in logcat is expected).
- ML Kit often drops the trailing `<` of MRZ line 1, so a short name line is
  accepted. Line 2 carries the check digits and stays strict.
- ML Kit reports about -18 degrees pitch for a normal frontal portrait, so
  the up-down limit is 22 degrees and the left-right limit 15.
- The pinning dialog gives no focus event. `MainActivity.lock()` rechecks
  for up to 30 seconds after asking.
- If the app becomes device owner while pinned, it must stop and restart
  lock task to move from basic to full lock.
- The HOME intent filter sits on the `.KioskHome` alias, enabled only while
  the full lock is applied. On `MainActivity` itself the app kept the Home
  role after device owner was removed, so leaving reopened the app.
- Clearing app data in basic mode also clears the PIN. Only device owner
  mode prevents that.
- `FLAG_SECURE` is on in release only, so debug builds allow screenshots.

### Signed device requests

- `POST /api/devices` with `publicKey` (P-256 SPKI, base64) keeps the first
  key in `devices.meta`; another key gets 409. After that the device's
  checks need `x-device-id`, `x-device-time` and `x-device-signature`:
  ECDSA over `POST\n/api/checks\n<time ms>\n<sha256 hex of body>`, five
  minute window. A stale time returns 401 with `serverTime`.
- A valid signature replaces `x-api-key` for that route only. Devices
  without a key (Expo app) keep using `x-api-key`.
- The app works with an API that lacks this: it keeps sending the access
  key, and `unverifiable` records are refused until the API is redeployed.
- API e2e without Docker: PGlite with `@electric-sql/pglite-socket`
  (`maxConnections` above 5) is enough.

### Kiosk management

- `photo_check.kiosks` has one row per phone, created by its first report:
  what the console wants (`lock_enabled`, PIN hash and `pin_version`) and what
  the phone last said (`lock_mode`, `escape_count`, `applied_pin_version`).
- `POST /api/kiosks/report` accepts only signed requests, so the shared
  `x-api-key` cannot fetch a PIN hash. `GET` and `PATCH` never return it.
- PIN hashing must match on both sides (PBKDF2-SHA256, 210,000 rounds, 16
  byte salt). `kiosk-pin.test.ts` and `PinTest.kt` share one test vector.
- A 6-digit PIN hash can be guessed offline by anyone who can read the
  table: treat database access as access to the PINs. Until console sign-in
  exists, anyone with the shared key can also change them.
- PIN versions are compared with "different", not "newer", so a rebuilt
  database still works. Changing the server address resets the version.
- `004-kiosks.sql` must sort before `005-acl.sql`, which sets owner and grants
  for every table.
- `stopLockTask` finishes late. Reading the lock state right after it counted
  false escapes, so `wasPinned` is only kept while the lock is wanted.
- Area lock: `kiosk/Area.kt` decides, `AreaGuard.kt` listens. A position
  counts as inside when it could be inside given its accuracy. Positions worse
  than 200 m (or the radius, if larger) or older than 5 minutes are ignored.
- Android location updates come at most every 15 seconds, so allow that long
  in tests. Emulator: `adb emu geo fix <lng> <lat>`; fake locations need
  `appops set --uid 2000 android:mock_location allow` and
  `cmd location providers add-test-provider gps`.
- It is a rule for honest use, not proof of place: a rooted phone can hide a
  fake location.
- PGlite handles one connection: run the e2e files one at a time against it.

### Emulator

- Edit `emulator/resources/Toren1BD.posters` to place a picture in front of
  the virtual back camera; swap it live with
  `adb emu virtualscene-image wall <png>`.
- `-gpu host` is needed. Software graphics use eight cores and make the
  camera unusable. The emulator has no NFC.

## Mobile UI

- Flat design: no shadows or elevation. `global.css` already sets
  `--surface-shadow` / `--overlay-shadow` to `none`; HeroUI toast, surface and
  dialog read those. Depth comes from `border-separator`, `*-soft` tints and
  type size only. Keep new components on borders, never `shadow-*`.
- Every check screen uses `ScreenShell` with `step`, `cancelable` and a sticky
  `footer`: one primary action (HeroUI `size="lg"`, 56 pt) at the thumb, the
  recovery action (outline) under it, cancel with a confirm in the header.
- Chip read starts by itself when the chip screen opens (one tap less).
  "Continue without chip" cancels the read and ignores its late result.
- Result screen order: simulated notice, advisory, lights, reasons, photos,
  demo specimen tools (collapsed). The action that agrees with the advisory
  is primary; the other opens the override reason picker.
- After a decision the app returns to the home tab, which shows the last
  check (decision, simulated, sync) and the Start check button: next
  traveller is one tap.
- Screens never call services for API or stored data: they use React Query
  hooks in `src/hooks/`. `use-audit-log` (shared `AUDIT_LOG_KEY`, focus
  refetch, optional 5 s poll), `use-sync-checks` (mutation, invalidates the
  audit log on settle; also drives start-up, 30 s and app-foreground sync in
  `app-providers`), `use-demo-reference` (lookup/compare mutations over
  `services/demo-reference-api.ts`, refused outside demo builds). Session
  `reset` invalidates the audit log so home shows the last check at once.
- QueryClient defaults are offline-first: `networkMode: 'always'` (most data
  is local, and RN has no online manager wired), `retry: 1` for queries,
  no retry for mutations (sync has its own retry loop and dedupes runs),
  `staleTime` 30 s, no focus refetch (screens refetch on navigation focus).
- Chip read (`readChip`) is native hardware with progress callbacks and
  cancel, so it stays in the chip screen, not in a query hook.
- Brand theme: all colours are tokens in `apps/mobile/global.css` (light and
  dark under `@layer theme { :root { @variant ... } }`; without `:root` the
  HeroUI defaults win and the app renders blue/grey). Accent is brand teal
  `#0e7490` (same as web `themeConfig.color` and landing `--primary`); dark
  accent `#22b3cc`. Components use token classes (`text-success`,
  `bg-accent-soft`, `light-tone.ts`) or `useThemeColor` for icon props, never
  hex. Accent, success, warning, danger and muted all reach WCAG AA (>= 4.5:1)
  on background and surface in both modes. Biome's duplicate-custom-property
  rule is off for `global.css` only (light/dark variants repeat names).
- Appearance (System / Light / Dark) is stored with the other settings and
  applied with `Uniwind.setTheme`. `SettingsProvider` renders nothing until
  settings load, so the first screen paints in the chosen theme.
  `useResolvedAppTheme` (status bar) follows Uniwind's explicit theme.
- Query retry: once, only for `isTransientError`; mutations never retry.
  `use-sync-checks` only calls `syncPendingChecks` (serial, keeps audit order).
- `expo-env.d.ts` is generated by `expo start`: ignored in `biome.json`.
- iOS Simulator: `expo start --go` (expo-dev-client is installed, so plain
  `--ios` looks for a dev build). `expo-camera` has a simulator
  code path for `takePicture` (not yet exercised here).

## Landing (`apps/landing`)

- Brand is PassGuard (user choice, Dec 2026) on landing and console; package
  names stay `@photo-check/*`. Hosted at `passguard.mela-create.com`, console
  at `console.passguard.mela-create.com`.
- Light theme by default (`theme-script.ts`). Story order: hero (white),
  threat, flow, control, trust (`tone="ink"`, forced dark), specifications,
  supervisor, status, CTA (ink). Numbers run 01-07 in a mono label column.
- Editorial look, user asked for "not AI slop": no glow blobs, grid
  backgrounds, pill badges or buttons, icons in tinted squares, hover lifts or
  large shadows. Use hairline borders, numbered rows and plain type instead.
- Copy matches what runs today: real chip reads on Android, open YuNet /
  SFace / MiniFASNet engines not yet evaluated, morph "not checked", empty
  trust store. Keep `status-data.ts` and `flow-steps.ts` in sync with reality.
- Hero is a looping demo of the officer app result screen (`use-demo-loop`,
  `demo-scenarios.ts`): genuine, photo swap, impostor, unknown issuer. Phone
  frame from `sm` up; below `sm` the frame is dropped and it renders as a flat
  card (a phone inside a phone looked wrong). Reduced motion shows the static
  result. Scenario copy must match the real mobile result screen labels. Other mockups (decision card, audit chain,
  console) carry an "Example" or "Layout only" badge and a caption. Never add numbers,
  accuracy figures, logos or testimonials to them.
- SEO lives in `apps/landing/src/lib/seo.ts` (title, description, canonical,
  Open Graph, Twitter, JSON-LD). Icons, manifest, `og-image.png` (1200x630),
  `robots.txt` and `sitemap.xml` are static files in `public/`; the console
  has the same icons plus `robots.txt` Disallow and a noindex meta. Icons are
  the mobile app icon (`apps/mobile/assets/icon.svg`), rounded for the
  favicon and square for app icons, rendered with the repo's `sharp`. The
  `BrandMark` component in landing and web inlines the same SVG.
  The shape source is `ic_launcher_foreground.xml` in `apps/android`; change
  the mark in all four apps and on `og-image.png` together.
  Bump `sitemap.xml` `lastmod` when landing copy changes.
- `@mesob/ui/components/*` maps to `components/ui/*`, so the package
  `ThemeToggle` is not importable; the landing has its own.
- Theme toggle label must not depend on `resolvedTheme`: the provider
  resolves the system theme on the client only, so SSR and hydration differ.
  The no-flash theme script goes in `head().scripts`, since Biome forbids
  `dangerouslySetInnerHTML` outside the web root override.
- `Button render={<a>text</a>}` drops `rightSection`, and an empty
  `render={<a />}` fails `useAnchorContent`. Use `LinkButton`
  (`buttonVariants` on a plain anchor) for links.
- Brand is emerald (`#047857` light, `#6EE7B7` dark) on green-tinted
  neutrals, in oklch in `src/styles/theme.css`.
- Mobile menu links scroll in `requestAnimationFrame` after closing the menu;
  unmounting the menu during the default anchor jump cancels the scroll.
- `VITE_SUPERVISOR_URL` and `VITE_API_URL` are read at build time for the
  console and API reference links.

## Mobile flow

- Scan first: `/check/scan` (ML Kit OCR, dev build only) fills the MRZ,
  `/check/chip` auto-reads and shows the chip identity, `/check/live` takes
  the face, `/check/result` compares. `/check/mrz` is the manual fallback,
  prefilled from scan params.
- Officer UI has no mock or simulated labels (user request, Dec 2026). The
  record still carries `engineVersion` and the API stores `mode` and
  `simulated`. The mock scenario picker is under a Developer card shown only when `appVariant` is development.
- The demo specimen reference card was removed from mobile; the API
  `demo-references` routes stay for the web console.
- Mobile brand is emerald, tokens in `apps/mobile/global.css`; `Notice` and
  result status have no tone, colour comes from icons only.

## Amharic

All Amharic copy is a draft. A native speaker / officer must review it
before a pilot. The mobile redesign (Dec 2026) added many new Amharic
strings (step indicator, chip stages, capture hints, notices, history sync,
settings captions, cancel confirm): all draft.

## Setup

- JMRTD 0.7.18, scuba-sc-android 0.0.18 and spongycastle 1.58.0.0: same
  versions as the open-source `tananaev/passport-reader` Android app.
- `infra/compose.yaml` Postgres or any PostgreSQL 17: set `DATABASE_URL`,
  then `pnpm db:apply` and `pnpm db:seed`.
- `API_HOST=0.0.0.0` lets a phone on the same Wi-Fi reach the API.
- `EXPO_PUBLIC_MOCK_HARDWARE=true` forces the mock chip reader and engine
  (works in Expo Go).

## Hosting the API

- A plain Worker cannot run the face engine: onnxruntime-node and sharp are
  native, and inference needs about 270 MB RSS (87 MB idle, measured).
- Cloudflare Containers need the Workers Paid plan (401 on `containers/me`
  otherwise). `@cloudflare/containers` is deprecated; the replacement is the
  Durable Object Container API. Not used: we host on Render instead.
- Hugging Face Docker Spaces need PRO (402) since 2026, even on cpu-basic.
- Google Cloud Run needs an open billing account; ours were closed.
- Northflank's free Sandbox asks for a card; we did not use it.
- Render free web service (0.1 CPU / 512 MB, Virginia) builds
  `apps/api/Dockerfile` from the public repo URL with the repo root as
  context. It sleeps after 15 min idle (about 50 s cold start), so the proxy
  cron pings `/api/health` every 10 minutes. `FACE_THREADS=1` plus model
  warm-up keeps a check at about 2 s compute on that CPU.
- `apps/api-worker` is only a proxy: `ORIGIN_URL` points at
  `https://photo-check-api.onrender.com`. Its old `PhotoCheckApi` Durable Object class is deleted by migration
  `v2`; keep both migration tags.
- `pnpm deploy` is a pnpm builtin: use `pnpm run deploy` or `pnpm deploy:proxy`.
- `tsup` bundles every JS dependency and leaves only `onnxruntime-node`,
  `sharp` and `@cornerstonejs/codec-openjpeg` external; the Dockerfile
  installs exactly those three and downloads the models at build time.
- The API key lives in `apps/api-worker/.dev.vars` (gitignored), in the
  Render environment and in the EAS `preview` environment as a sensitive
  `EXPO_PUBLIC_API_KEY`. It is built into the APK, so it is a speed bump,
  not real auth.
- Render does not redeploy on push: a console page that 404s while
  `/api/health` is fine means the API build is older than the console.
  Compare the paths in `/api/openapi.json` (with the key) to
  `apps/web/src/data/openapi.json`, then trigger a manual Render deploy.
- The Dockerfile build stage runs `pnpm install --ignore-scripts`: the root
  `prepare` (`lefthook install`) needs git, which the slim image lacks.
  Native packages are installed by npm in the runtime stage, so the
  bundling stage needs no install scripts.
- Expo Kotlin `Function { }` blocks must return a value: `return@Function`
  alone is `Unit` and fails `compileReleaseKotlin`; use `return@Function null`.

## Hosting web and landing (Cloudflare Workers)

- `pnpm deploy:console` and `pnpm deploy:landing` build with the
  production `VITE_*` values inline in each package's `build:cloudflare`
  script, then `wrangler deploy`. Inline env wins over `.env.local`; the
  console build sets `VITE_API_KEY=` empty so the local key is never
  bundled. Grep `dist/` for the key after changing the build.
- `@cloudflare/vite-plugin` is pinned to v1: v2 (beta) ignores
  `wrangler.jsonc`, needs `cloudflare.config.ts` and the `cf` CLI, and its
  builds cannot be deployed with wrangler. The plugin is only added on
  `vite build`, so `pnpm dev:*` stays plain Vite.
- Workers: `passguard-landing` (`passguard.mela-create.com`),
  `passguard-console` (`console.passguard.mela-create.com`),
  `photo-check-api` proxy (`api.passguard.mela-create.com` plus the old
  `photo-check-api.mela-create.com`, which the installed APK still calls).
- The Render API allows one CORS origin (`WEB_ORIGIN`), so the proxy answers
  preflights and sets `access-control-allow-origin` itself for
  `ALLOWED_ORIGINS`.
- Nested subdomains (`console.passguard...`, `api.passguard...`) are not
  covered by the zone's universal `*.mela-create.com` certificate; the
  Workers custom domain issues its own certificate, which takes a few
  minutes after the first deploy (TLS handshake failure until then).
- New API routes reach the hosted API only after Render redeploys from the
  pushed repo.
- Landing hero SVG: CSS `transform` on a `<g>` replaces its `transform`
  attribute, so position with an outer `<g transform>` and animate an inner
  `<g class>`. Keep animations inside `prefers-reduced-motion:
  no-preference` instead of `!important` overrides (Biome flags them).
- Landing dev server binds 127.0.0.1; open `http://127.0.0.1:5700`, not
  `localhost`, in the preview browser.
