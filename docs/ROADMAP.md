# Next level roadmap

This roadmap is ordered by user impact and money risk. Sizes are relative: small is about one focused work session, medium is a few sessions with tests, and large is a multi-part feature or cross-system change. Paths are exact. New paths are marked as new.

## Phase 1: UX and design

1. **Small, remove jargon from the primary path.** Replace “onchain directory”, “RPC”, “token account”, and unexplained “Ajo Score” with plain descriptions while keeping technical details in a debug/help view. Add distinct copy for paid, covered, due, waiting, and failed. Touch `app/app/page.tsx`, `app/app/components/circle-ring.tsx`, `app/app/globals.css`, `app/app/README.md`.

2. **Small, make loading and failure states truthful.** Preserve selected-circle load errors instead of converting them to zero balances, show stale-data status separately from an RPC failure, and add a retry action. Touch `app/app/page.tsx`, `app/app/hooks/use-circle-data.ts`, `app/app/api/circles/route.ts`.

3. **Medium, build a public invite preview.** Make `/join/[circleAddress]` render the circle name, contribution, schedule, available turns, deposit formula, risk note, invalid/full/cancelled states, and a clear connect action before redirecting into the app. Touch `app/app/join/[circleAddress]/page.tsx`, `app/app/page.tsx`, `app/app/globals.css`, `app/app/layout.tsx`.

4. **Medium, design first-run onboarding.** Explain wallet connection, test money versus real money, deposit protection, missed payments, and what a user signs. Store only completion state, never wallet secrets. Touch `app/app/page.tsx`, `app/app/globals.css`, `app/app/layout.tsx`, `README.md`.

5. **Medium, make wallet state wallet-agnostic.** Replace Phantom-specific copy with adapter-neutral copy, show the selected network before signing, make connect rejection and pending-request recovery explicit, and keep account-switch privacy behavior. Touch `app/app/providers.tsx`, `app/app/page.tsx`, `app/app/hooks/use-circle-data.ts`, `app/app/globals.css`.

6. **Small, enforce mobile interaction targets.** Raise critical mobile controls to at least 44px, add safe-area padding, test long circle names and 12 members, and add a compact mobile navigation model. Touch `app/app/globals.css`, `app/app/page.tsx`, `app/app/components/circle-ring.tsx`.

7. **Medium, split the monolithic app shell into routes.** Introduce `/app`, `/app/circles`, `/app/circles/[address]`, `/app/create`, `/app/money`, `/app/score`, `/app/help`, `/terms`, and `/risk`, keeping the current flow working during migration. Touch `app/app/page.tsx`, `app/app/layout.tsx`, `app/app/join/[circleAddress]/page.tsx`, new files under `app/app/app/`, new files under `app/app/terms/`, `app/app/risk/`.

8. **Medium, add browser UX coverage.** Test connect, disconnect, account switch, create, invite, join, pay, claim, covered default, completion, empty states, and 390px layout with a mocked wallet. Touch new files under `app/e2e/`, `app/playwright.config.ts`, `app/package.json`, `package.json`.

## Phase 2: Development hardening

1. **Large, add on-chain safety controls.** Add pause, contribution cap, per-circle TVL cap, active-circle cap, allowlist mode, and admin setters with explicit recovery exceptions. Validate every transition and write the economic policy first. Touch `programs/ajo_circles/src/state.rs`, `programs/ajo_circles/src/constants.rs`, `programs/ajo_circles/src/error.rs`, `programs/ajo_circles/src/instructions/init_config.rs`, `programs/ajo_circles/src/instructions/create_circle.rs`, `programs/ajo_circles/src/instructions/join_circle.rs`, `programs/ajo_circles/src/instructions/contribute.rs`, `programs/ajo_circles/src/instructions/cancel_circle.rs`, `programs/ajo_circles/src/lib.rs`, `sdk/src/index.ts`, `sdk/src/idl/ajo_circles.json`, `sdk/src/idl/ajo_circles.ts`, `sdk/src/idl/ajo_circles_idl.ts`.

2. **Medium, close the accounting edge cases.** Decide and implement the policy for all members defaulting, last-round default, forfeiture dust, vault authority checks, and account rent/close behavior. Touch `programs/ajo_circles/src/instructions/settle_default.rs`, `programs/ajo_circles/src/instructions/claim_payout.rs`, `programs/ajo_circles/src/instructions/claim_forfeit_share.rs`, `programs/ajo_circles/src/instructions/withdraw_deposit.rs`, `programs/ajo_circles/src/instructions/refund_deposit.rs`, `programs/ajo_circles/src/error.rs`, `docs/SECURITY.md`, new `docs/ECONOMICS.md`.

3. **Medium, make token assumptions explicit.** Validate configured mint owner and decimals, choose whether legacy SPL Token or Token-2022 is supported, derive the token program consistently, and remove the fixed six-decimal display assumption from general money code. Touch `programs/ajo_circles/src/instructions/init_config.rs`, `programs/ajo_circles/src/instructions/initialize_vaults.rs`, `programs/ajo_circles/src/instructions/join_circle.rs`, `app/app/page.tsx`, `app/app/lib/token-balance.ts`, `sdk/src/index.ts`, `docs/SECURITY.md`.

4. **Small, remove circle ID collisions.** Replace the UI second-based ID with a collision-safe client ID and handle an existing PDA without presenting a generic failure. Touch `app/app/page.tsx`, `sdk/src/index.ts`, `app/app/hooks/use-circle-data.ts`.

5. **Large, add property and state-machine tests.** Cover conservation, deposits, maximum values, all-default, last-round default, collusion/many wallets, replay, wrong authorities, wrong token programs, and randomized action sequences. Touch `tests/ajo_circles.ts`, `sdk/test/sdk.test.ts`, new `tests/property/` or `programs/ajo_circles/proptest/`, `Cargo.toml`, `programs/ajo_circles/Cargo.toml`, `docs/SECURITY.md`.

6. **Medium, improve SDK read efficiency.** Make `walletSummary` discover once, avoid N+1 `fetchCircle` calls where possible, add account batch readers, and test mocked RPC call counts. Touch `sdk/src/index.ts`, `sdk/test/sdk.test.ts`, `sdk/README.md`.

7. **Medium, add shared RPC and transaction observability.** Give every request a typed stage, retain a sent signature when confirmation times out, expose retry status, and log redacted request outcomes without full wallet identifiers. Touch `app/app/page.tsx`, `app/app/hooks/use-circle-data.ts`, `app/app/providers.tsx`, `app/app/api/circles/route.ts`, new `app/app/api/status/route.ts`.

8. **Medium, add CI quality gates.** Run install, format, SDK build/test, type check, app lint/build, Anchor build/test, property tests, and a mainnet-config safety check on pushes and pull requests. Touch new `.github/workflows/ci.yml`, `package.json`, `app/package.json`, `sdk/package.json`, `README.md`.

9. **Large, build the indexer-backed read model.** Index circles, members, contributions, payouts, defaults, scores, signatures, and indexer freshness. Make event ingestion idempotent and verify webhook authenticity. Touch new `app/app/api/webhooks/helius/route.ts`, new `app/app/api/circles/[address]/route.ts`, new `app/app/api/wallets/[address]/circles/route.ts`, new `app/lib/indexer/`, new `migrations/`, `app/app/api/circles/route.ts`, `app/app/hooks/use-circle-data.ts`, `docs/ARCHITECTURE.md`.

10. **Medium, keep RPC as a bounded fallback.** If indexer freshness is outside the agreed threshold, read only the requested circle directly and label the response stale. Remove full `getProgramAccounts` scans from the normal dashboard path. Touch `app/app/api/circles/route.ts`, `app/app/hooks/use-circle-data.ts`, new `app/app/api/circles/[address]/route.ts`, `docs/ARCHITECTURE.md`.

## Phase 3: Mainnet staging

1. **Medium, define cluster configuration.** Add explicit cluster, program ID, mint, decimals, RPC, environment name, and feature flags. Fail startup and build when mainnet and devnet values are mixed. Touch `.env.example`, new `app/.env.mainnet.example`, `app/app/providers.tsx`, `app/app/page.tsx`, `sdk/src/index.ts`, `Anchor.toml`, `README.md`.

2. **Medium, configure real USDC safely.** Verify the official mainnet USDC mint and decimals, create a production config checklist, and ensure test-money routes and demo periods cannot render on mainnet. Touch `app/app/api/test-money/route.ts`, `app/app/page.tsx`, `app/app/providers.tsx`, `.env.example`, new `docs/MAINNET.md`.

3. **Medium, create the admin and authority runbook.** Create a Squads multisig procedure, transfer and verify upgrade authority, set config admin, document signer separation, and define key rotation. Touch new `scripts/admin/verify-authority.ts`, new `scripts/admin/set-caps.ts`, new `scripts/admin/pause.ts`, new `docs/RUNBOOK.md`, new `docs/MAINNET.md`, `STATUS.md`.

4. **Medium, rehearse launch limits.** Deploy the hardened program under a new devnet program ID, configure allowlist and caps, run a tiny full cycle with a covered default, and record signatures and balances. Touch new `docs/REHEARSAL.md`, new `docs/MIGRATION.md`, `Anchor.toml`, `README.md`, `scripts/devnet-smoke.ts`, `scripts/demo.ts`.

5. **Medium, add production monitoring.** Track RPC health, indexer lag, transaction failures, default settlements, vault balances, relayer balance, and app version. Do not send raw wallet addresses as analytics identifiers. Touch new `app/app/api/status/route.ts`, new `app/app/status/page.tsx`, new `app/lib/monitoring/`, `app/package.json`, `docs/RUNBOOK.md`.

6. **Small, finish secrets operations.** Move production secrets to the deployment secret store, add secret scanning and rotation instructions, separate faucet and relayer keys, and ensure no secret is logged. Touch `.gitignore`, `.env.example`, new `.github/workflows/secret-scan.yml`, `app/app/api/test-money/route.ts`, `docs/RUNBOOK.md`, `docs/MAINNET.md`.

7. **Medium, publish trust and risk pages.** Explain non-custody, smart-contract risk, no guarantee of recovery, default behavior, fees, network risk, privacy, and legal review status without making legal conclusions. Touch new `app/app/terms/page.tsx`, new `app/app/risk/page.tsx`, new `app/app/help/page.tsx`, `app/app/layout.tsx`, `README.md`.

8. **Large, run the production-shaped rehearsal.** Use the production-shaped devnet environment, indexed reads, mainnet-style caps, pause procedure, wallet flows on phone and desktop, monitoring alerts, rollback, and recovery. Touch new `docs/REHEARSAL.md`, new `docs/RUNBOOK.md`, `STATUS.md`, `docs/SECURITY.md`.

## Exit criteria

Phase 1 exits when a first-time user can understand and complete the invite-to-join flow on a 390px phone without jargon or false empty states. Phase 2 exits when the accounting policy is explicit, property tests pass, normal reads do not scan the full program, and safety controls are on-chain. Phase 3 exits only when the hardened program, multisig authority, real-mint configuration, CI, monitoring, secrets process, and production-shaped rehearsal all pass together.
