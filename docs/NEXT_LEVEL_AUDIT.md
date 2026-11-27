# Next level audit

Audit date: 2026-11-28. This is a code and repository audit, not a security audit. I read the program, SDK, app, scripts, tests, documentation, configuration, lockfiles, and generated IDL. No program or app code was changed for this audit.

## Executive assessment

Ajo Circles is a useful devnet demo with a carefully tested deterministic accounting core. It is not ready for real money. The current boundary is clear in [README.md](../README.md:86), [STATUS.md](../STATUS.md:39), and [docs/SECURITY.md](SECURITY.md:3): the test mint is not real value, the app flow has not been signed end to end from a browser wallet, and there has been no independent audit.

The highest impact next work is:

1. Make the product understandable and reliable on a phone, especially invite, wallet, account switch, and transaction states.
2. Replace account scans and polling with an indexed read model before public growth.
3. Harden the program with caps, pause controls, explicit authority policy, and economic property tests.
4. Stage mainnet with a separate configuration, multisig authority, monitoring, and a rehearsed runbook.

## UX audit

### Onboarding and navigation

- There is one large client page rather than a product flow with separate landing, invite preview, home, circle, money, help, and risk screens. The page owns most state and actions in [app/app/page.tsx](../app/app/page.tsx:237), while the only dedicated invite route redirects straight back to `/?circle=...` in [app/app/join/[circleAddress]/page.tsx](../app/app/join/[circleAddress]/page.tsx:3). This makes an invite dependent on the main page loading before a guest sees what they are joining.
- The connected experience begins with circles and balances, but there is no first-run explanation of wallet, deposit, default cover, or test money. The existing planned information architecture explicitly calls for onboarding and a public invite preview in [docs/NEXT_LEVEL_PLAN.md](NEXT_LEVEL_PLAN.md:120) and [docs/NEXT_LEVEL_PLAN.md](NEXT_LEVEL_PLAN.md:157), which are not implemented routes.
- A disconnected user sees an empty state and an open-circle directory, but the directory is still an onchain directory and the primary explanation is brief in [app/app/page.tsx](../app/app/page.tsx:1284) and [app/app/page.tsx:1686). There is no Learn, Risk, Terms, or Help route in the app tree.

### Wallet connect and account switching

- The wallet list is `[]` in [app/app/providers.tsx](../app/app/providers.tsx:42), so the adapter relies on auto-discovery rather than presenting an intentional supported-wallet choice. The copy and state are Phantom-centric even though the README says Phantom and Solflare are supported. See [app/app/page.tsx](../app/app/page.tsx:1163) and [README.md](../README.md:11).
- The app does handle a changed wallet address, clears wallet-scoped data, blocks signing, disconnects, and asks the user to reconnect in [app/app/page.tsx](../app/app/page.tsx:433) and [app/app/page.tsx](../app/app/page.tsx:460). The weakness is that the recovery requires a second manual connect flow, and the banner says “Phantom switched” even when the adapter reports another wallet.
- The demo wallet mode writes raw secret keys to browser local storage in [app/app/hooks/use-demo-wallet.ts](../app/app/hooks/use-demo-wallet.ts:29). This is explicitly a local dev convenience, not a safe user wallet model. The UI labels it as demo and test money in [app/app/page.tsx](../app/app/page.tsx:1174), but the separation should be impossible to miss and must not ship in a mainnet build.
- The connect action is hidden behind a wallet-adapter button whose loading fallback is only `Connect` in [app/app/page.tsx](../app/app/page.tsx:41). There is no explanation of why a wallet is needed, what permissions are requested, or what network is selected before opening the wallet.

### Loading, empty, and stale states

- The data hook has loading state, skeletons, stale query data, rate-limit retries, and a 6-second visible-tab poll in [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:94) and [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:402). This is a solid demo baseline.
- Selected-circle loading errors are swallowed and replaced with zero members and zero vault balances in [app/app/page.tsx](../app/app/page.tsx:390). That can look like an empty or empty-pot circle instead of a failed read. Preserve the error and distinguish “not loaded” from “zero”.
- The API can return stale data with a reason in [app/app/api/circles/route.ts](../app/app/api/circles/route.ts:130), but the UI renders the reason as an RPC error rather than explaining that the displayed data may be old in [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:241).
- The app has no explicit pending transaction recovery state after a browser refresh, no transaction history, and no durable “sent but not confirmed” record. Confirmation is a bounded status loop in [app/app/page.tsx](../app/app/page.tsx:208), so a slow but successful transaction can be reported as a failure.

### Mobile layout

- There is responsive CSS for 900px and 680px breakpoints in [app/app/globals.css](../app/app/globals.css:1303), including a one-column selected-circle layout and hidden directory values at 680px. This is evidence of mobile work, not evidence of a tested phone flow.
- The mobile header hides all nav links and keeps the wallet controls in the top bar in [app/app/globals.css](../app/app/globals.css:1325). There is no bottom navigation, safe-area handling, or dedicated mobile invite screen.
- Several important actions are small or compressed on mobile: the header wallet button is 38px high at [app/app/globals.css](../app/app/globals.css:1335), and directory buttons are 36px high at [app/app/globals.css](../app/app/globals.css:1466). The planned minimum tap target is 44px in [docs/NEXT_LEVEL_PLAN.md](NEXT_LEVEL_PLAN.md:91), so the current implementation does not meet its own target.
- The circle ring is a large visual centerpiece and the member list follows it. The mobile layout stacks them, but there is no tested behavior for a 12-member circle, long names, long error copy, or an open-in-wallet invite deep link.

### Error messages and jargon

- Error mapping is better than raw Anchor errors and covers many known program codes in [app/app/page.tsx](../app/app/page.tsx:91). Unknown errors still collapse to “That request did not finish”, which loses whether the wallet, RPC, simulation, confirmation, or program failed.
- The visible copy uses jargon that a savings-group user may not know: “onchain directory” at [app/app/page.tsx](../app/app/page.tsx:1688), “devnet” throughout [app/app/page.tsx](../app/app/page.tsx:1195), “Ajo Score” without an explanation at [app/app/page.tsx](../app/app/page.tsx:1375), “test USDC”, “token account”, “RPC”, and “payout”. Some of these are appropriate technical labels for a debug view, but the primary path needs plain-language explanations.
- The UI says “settled this round” for both contributions and covered defaults in [app/app/page.tsx](../app/app/page.tsx:1581). That hides the important distinction between paying and being covered from a deposit.
- The current copy presents `USDC` with a fixed six-decimal assumption in [app/app/page.tsx](../app/app/page.tsx:45) and [app/app/components/circle-ring.tsx](../app/app/components/circle-ring.tsx:17). That is correct for the current test mint, but unsafe as a general mainnet money display unless the mint and decimals are validated.

## Performance and data access

### Current RPC patterns

| Area | Current calls and frequency | Problem | Indexer replacement |
| --- | --- | --- | --- |
| Public directory | `getProgramAccounts` for Circle and Member accounts in parallel in [app/app/api/circles/route.ts](../app/app/api/circles/route.ts:18). A wallet request adds a member memcmp filter. | This scans the program account set on every cold or expired cache read. It is server-side but still scales with total accounts. | Query indexed circles and memberships by status, creator, and wallet. Keep direct RPC only for a fresh single-circle read or confirmation. |
| Creator recovery | After wallet member results, `getMultipleAccountsInfo` fetches circle accounts missing from the public Circle result in [app/app/api/circles/route.ts](../app/app/api/circles/route.ts:41). | Extra read path is needed because the wallet filter is not a join. | Store the circle address on the membership row and join in the database. |
| API cache | Per-process `Map`, 5,000ms TTL, in-flight deduplication, stale-while-revalidate response headers, and devnet fallback in [app/app/api/circles/route.ts](../app/app/api/circles/route.ts:12) and [app/app/api/circles/route.ts](../app/app/api/circles/route.ts:77). | Vercel instances do not share this cache. A cold instance scans again. The fallback silently changes endpoint. POST invalidation only clears the current instance. | Shared indexed storage and a shared cache. Include indexer freshness in the response. |
| React Query | Directory and wallet queries have 4-second stale time and 6-second visible-tab refetch in [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:94). | The wallet query calls `/api/circles?wallet=...`, while the directory query calls the unscoped endpoint. They are separate full reads. | One wallet/dashboard API response backed by indexed tables, with event-driven invalidation after a user transaction. |
| Initial wallet refresh | The hook reads directory and wallet data, then score and config, then SOL balance and token balance in [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:267). | A normal refresh is multiple HTTP and RPC layers, with no batch for score/config/balances. | Indexed dashboard data plus one batched direct read for the connected wallet when freshness matters. |
| Token balance | `getAccountInfo` for the mint is cached by mint, then `getAccountInfo` for the ATA in [app/app/lib/token-balance.ts](../app/app/lib/token-balance.ts:12). SOL uses `getBalance` in [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:139). | Every balance refresh still has a direct account read and uses a process-local mint-owner cache. | Index balances only as a display cache, then direct-read after a confirmed transfer. |
| Selected circle | `getMultipleAccountsInfo` reads circle, all known members, pot vault, deposit vault, and mint in [app/app/page.tsx](../app/app/page.tsx:351). The hook separately fetches circle, member, score, and balances in [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:329). | Selecting or polling a circle can duplicate reads and the member list depends on the directory response. | `/api/circles/[address]` from indexed accounts and events, with direct RPC refresh only after a state-changing transaction. |
| Transaction path | Latest blockhash, simulation, send, repeated signature status plus block height, POST cache clear, and selected refresh in [app/app/page.tsx](../app/app/page.tsx:483). | Simulation and confirmation are appropriate, but there is no websocket subscription or durable transaction state. | Keep direct confirmation. Add a transaction table or short-lived status endpoint for recovery and observability. |
| SDK discovery | `listMembers` uses `program.account.member.all` in [sdk/src/index.ts](../sdk/src/index.ts:349). `listCirclesForWallet` uses two `.all` calls, then one `fetchCircle` per membership in [sdk/src/index.ts](../sdk/src/index.ts:358). `walletSummary` calls `listCirclesForWallet` twice through `circles` and `nextPayment` in [sdk/src/index.ts](../sdk/src/index.ts:422). | `.all` is `getProgramAccounts` through Anchor. The summary duplicates the expensive discovery and can become N+1. | Add indexed SDK read methods or accept preloaded memberships. Do not use full scans for an app dashboard at scale. |
| Browser start check | `getVersion` runs once when the provider mounts in [app/app/providers.tsx](../app/app/providers.tsx:16). | Useful diagnostic, but it is another request and does not validate cluster, program ID, or mint. | Validate environment and cluster at startup, then expose health from a server status route. |

The existing polling intervals are 6 seconds for directory and wallet queries and 6 seconds for the selected circle, with a 30-second clock update for normal circles and 1-second clock update for demo circles in [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:99), [app/app/hooks/use-circle-data.ts](../app/app/hooks/use-circle-data.ts:408), and [app/app/page.tsx](../app/app/page.tsx:404). The cache TTLs are 4 seconds in React Query and 5 seconds in the API. These are reasonable for a small demo, but the doubled directory reads and process-local cache make them unsuitable as the primary scalability strategy.

## Program risk review

### Validations and arithmetic

- The program validates name length, positive contribution, minimum period, and member count in [programs/ajo_circles/src/instructions/create_circle.rs](../programs/ajo_circles/src/instructions/create_circle.rs:30). It does not cap contribution, total circle value, active circles, or total deposits. The only constants are name, member, and fee limits in [programs/ajo_circles/src/constants.rs](../programs/ajo_circles/src/constants.rs:6).
- Arithmetic in the state-changing paths is generally checked, including deposit multiplication in [programs/ajo_circles/src/instructions/join_circle.rs](../programs/ajo_circles/src/instructions/join_circle.rs:39), deadline addition in [programs/ajo_circles/src/instructions/contribute.rs](../programs/ajo_circles/src/instructions/contribute.rs:30), and widened fee multiplication in [programs/ajo_circles/src/instructions/claim_payout.rs](../programs/ajo_circles/src/instructions/claim_payout.rs:99). The SDK `nextDeadline` helper uses plain bigint addition in [sdk/src/index.ts](../sdk/src/index.ts:188); it is off-chain and not a fund movement, but callers should still validate inputs.
- The UI converts decimal input through JavaScript `Number` before rounding in [app/app/page.tsx](../app/app/page.tsx:535). Very large values can lose precision before the program sees them. A production money form must parse decimal strings exactly and enforce a configured cap.

### Authority, signer, and account binding

- Creator authority is checked for circle creation, vault initialization, and cancellation through `Signer` and `has_one` constraints in [programs/ajo_circles/src/instructions/create_circle.rs](../programs/ajo_circles/src/instructions/create_circle.rs:12), [programs/ajo_circles/src/instructions/initialize_vaults.rs](../programs/ajo_circles/src/instructions/initialize_vaults.rs:11), and [programs/ajo_circles/src/instructions/cancel_circle.rs](../programs/ajo_circles/src/instructions/cancel_circle.rs:10).
- Member wallet authority is checked for join, contribution, refund, and withdrawal in [programs/ajo_circles/src/instructions/join_circle.rs](../programs/ajo_circles/src/instructions/join_circle.rs:10), [programs/ajo_circles/src/instructions/contribute.rs](../programs/ajo_circles/src/instructions/contribute.rs:10), [programs/ajo_circles/src/instructions/refund_deposit.rs](../programs/ajo_circles/src/instructions/refund_deposit.rs:10), and [programs/ajo_circles/src/instructions/withdraw_deposit.rs](../programs/ajo_circles/src/instructions/withdraw_deposit.rs:10).
- `settle_default` intentionally allows any caller after the deadline, and `claim_payout` intentionally allows any caller because the destination is bound to the recipient member. `finalize_score` also allows any caller while writing the member wallet's score account in [programs/ajo_circles/src/instructions/finalize_score.rs](../programs/ajo_circles/src/instructions/finalize_score.rs:9). That is not a fund theft path, but it allows third-party score finalization and rent payment. Decide and document whether score finalization must require the member signer.
- Token account constraints check mint and, for user source/destination accounts, owner. Vault paths check PDA and mint but do not explicitly re-check token authority in every instruction, for example [programs/ajo_circles/src/instructions/settle_default.rs](../programs/ajo_circles/src/instructions/settle_default.rs:17). The current invariant depends on vault initialization and the absence of a close/reinitialize path. Add explicit authority checks in hardening tests and, if practical, account constraints.
- `init_config` stores an admin but does not expose any admin setter or admin-only operation in [programs/ajo_circles/src/instructions/init_config.rs](../programs/ajo_circles/src/instructions/init_config.rs:19). This is a fixed bootstrap configuration, not an operational admin system.

### PDA seeds and account lifecycle

- Circle PDAs are scoped by `circle`, creator, and an eight-byte little-endian ID in [programs/ajo_circles/src/constants.rs](../programs/ajo_circles/src/constants.rs:2) and [programs/ajo_circles/src/instructions/create_circle.rs](../programs/ajo_circles/src/instructions/create_circle.rs:18). This prevents same-creator duplicate IDs but does not prevent a same-second collision in the current UI, which derives `circleId` from `Date.now() / 1000` in [app/app/page.tsx](../app/app/page.tsx:558). Use a collision-resistant client ID or retry on an existing PDA.
- Member, vault, and score seeds are separately namespaced in [programs/ajo_circles/src/constants.rs](../programs/ajo_circles/src/constants.rs:1) and [sdk/src/index.ts](../sdk/src/index.ts:14). The score instruction uses the literal `b"score"` in [programs/ajo_circles/src/instructions/finalize_score.rs](../programs/ajo_circles/src/instructions/finalize_score.rs:17), while the SDK uses the same string. Keep one shared source of truth in hardening work.
- There is no account close instruction. Cancellation changes status but does not close the Circle, Member, or vault accounts in [programs/ajo_circles/src/instructions/cancel_circle.rs](../programs/ajo_circles/src/instructions/cancel_circle.rs:16). Completion and refunds also leave accounts open in [programs/ajo_circles/src/instructions/withdraw_deposit.rs](../programs/ajo_circles/src/instructions/withdraw_deposit.rs:26). This avoids accidental close loss but leaves rent and token vault lifecycle undefined.

### Token assumptions

- The Rust program uses Anchor's token interface, so it is written to accept a configured legacy SPL Token or Token-2022 mint. The app nevertheless hardcodes `TOKEN_PROGRAM_ID` in create, withdraw, and several instruction builders, while it discovers the mint owner in some other paths. See [app/app/page.tsx](../app/app/page.tsx:577), [app/app/page.tsx](../app/app/page.tsx:865), and [app/app/lib/token-balance.ts](../app/app/lib/token-balance.ts:20). This inconsistency should be removed before supporting any non-legacy mint.
- The UI assumes six decimals in [app/app/page.tsx](../app/app/page.tsx:45), and the docs call the current token six-decimal test USDC in [README.md](../README.md:17). Mainnet configuration must validate the exact mint, owner, and decimals rather than relying on display constants.
- Treasury is constrained to the configured mint but not to a specific token program or treasury owner beyond the token account's own account rules in [programs/ajo_circles/src/instructions/init_config.rs](../programs/ajo_circles/src/instructions/init_config.rs:15). Define the allowed treasury policy before mainnet.

### Deposit sizing and defaults

- The deposit formula is `contribution * max(1, max_members - 1 - slot)` in [programs/ajo_circles/src/instructions/join_circle.rs](../programs/ajo_circles/src/instructions/join_circle.rs:39) and [sdk/src/index.ts](../sdk/src/index.ts:173). It covers one contribution for each remaining round after the selected turn, with a floor of one contribution for the last turn. The tests cover the deterministic formula and 3, 5, and 12-member conservation in [tests/ajo_circles.ts](../tests/ajo_circles.ts:1250).
- A member who receives a payout and then stops paying is covered until the remaining deposit is exhausted. That economic assumption is not identity-aware: one person can use many wallets, and the program has no allowlist, per-wallet limits, per-circle TVL cap, or proof that wallets represent different people. This is a documented mainnet risk in [docs/NEXT_LEVEL_PLAN.md](NEXT_LEVEL_PLAN.md:581), not a proven exploit in the current tests.
- On the last round, a defaulted recipient's available pot is moved to the deposit vault and counted in `forfeit_pool` in [programs/ajo_circles/src/instructions/claim_payout.rs](../programs/ajo_circles/src/instructions/claim_payout.rs:65). Eligible members can claim equal shares from the fixed `forfeit_total` in [programs/ajo_circles/src/instructions/claim_forfeit_share.rs](../programs/ajo_circles/src/instructions/claim_forfeit_share.rs:25).
- If every member has defaulted, `eligible_members` reaches zero in [programs/ajo_circles/src/instructions/settle_default.rs](../programs/ajo_circles/src/instructions/settle_default.rs:90). A defaulted recipient's forfeited pot can then remain in the deposit vault after completion because `claim_forfeit_share` requires `eligible_members > 0` in [programs/ajo_circles/src/instructions/claim_forfeit_share.rs](../programs/ajo_circles/src/instructions/claim_forfeit_share.rs:36), and there is no sweep or close path. This is a concrete stranded-funds edge case that needs an explicit economic policy and test.
- The current tests cover an early slot walkaway, shortfall, forfeiture, odd fee boundaries, and maximum member count in [tests/ajo_circles.ts](../tests/ajo_circles.ts:683) and [tests/ajo_circles.ts](../tests/ajo_circles.ts:1106). They do not cover the all-wallets-default case, a last-round default matrix, or coordinated many-wallet behavior.

### Demo-only behavior

The following are demo or devnet behavior, not mainnet product behavior:

- Demo periods of 60 seconds and 3 minutes are selectable in [app/app/page.tsx](../app/app/page.tsx:1851).
- The test-money API mints tokens and transfers SOL, has a devnet string guard, and reads a server secret in [app/app/api/test-money/route.ts](../app/app/api/test-money/route.ts:43). It must not exist in a mainnet build.
- Demo wallets generate or persist local keypairs in [app/app/hooks/use-demo-wallet.ts](../app/app/hooks/use-demo-wallet.ts:24).
- The app hardcodes Solana Explorer `cluster=devnet`, a devnet network label, and test USDC copy in [app/app/page.tsx](../app/app/page.tsx:40), [app/app/page.tsx](../app/app/page.tsx:1195), and [app/app/page.tsx](../app/app/page.tsx:1772).
- Devnet-only scripts reject non-devnet RPCs, for example [scripts/demo-ui-flow.ts](../scripts/demo-ui-flow.ts:14) and [scripts/devnet-smoke.ts](../scripts/devnet-smoke.ts:1). This is appropriate for the scripts as currently named.

## Test coverage gaps

Existing coverage is strong for deterministic happy paths and selected attack errors: 22 integration cases are claimed in [README.md](../README.md:47), with conservation loops in [tests/ajo_circles.ts](../tests/ajo_circles.ts:1250), PDA and helper tests in [sdk/test/sdk.test.ts](../sdk/test/sdk.test.ts:22), and a devnet account read in [sdk/test/devnet-circle.test.ts](../sdk/test/devnet-circle.test.ts:12). The gaps are:

- No fuzz or property testing. Add randomized state-machine tests for member count, slot order, contribution, deadlines, paid/default bitmasks, repeated calls, and arbitrary action interleavings. Assert total input equals vault balances plus all outputs, no member receives more than its allowed payout plus deposit, and `forfeit_pool` equals the unclaimed forfeiture balance.
- Add explicit all-members-default and last-round-default tests, including zero eligible members, one eligible member, shortfall, zero pot, odd pot, and dust.
- Add collusion and many-wallet tests that model one actor controlling all 12 wallets. The test should document what the protocol guarantees and what it cannot detect.
- Add boundary tests for maximum `u64` values that pass each validation, negative or near-overflow periods, name byte length versus character count, duplicate same-creator circle IDs, and a repeated create attempt.
- Add token tests for legacy SPL Token and Token-2022, wrong token program, wrong vault authority, wrong mint decimals, wrong treasury account, and a frozen or unsupported mint if the chosen mainnet mint can have those properties.
- Add authority tests for every signer and owner binding, especially third-party payout, default settlement, score finalization, destination ownership, and any future admin instruction.
- Add lifecycle tests for cancellation with every partial join count, repeated refund, completed withdrawal replay, account rent policy, and any future close path. Current code has no close path, so the desired policy must be decided first.
- Add app tests for wallet connect rejection, pending Phantom request, account switch, disconnect privacy, stale API response, 429 backoff, expired confirmation, invalid invite, empty directory, selected-circle load failure, long names, 12 members, 390px layout, and dark mode. There are no Playwright or accessibility test files in the repo.
- Add SDK tests proving `walletSummary` does not perform duplicate discovery after it is refactored, and add mocked RPC tests for the API cache, stale fallback, invalid wallet, and shared in-flight refresh.

## Mainnet readiness checklist

| Item | Result | Evidence and required next step |
| --- | --- | --- |
| Contribution and TVL caps | FAIL | No contribution, per-circle value, active-circle, or aggregate cap exists. Only 3 to 12 members and a 2% fee ceiling are present in [programs/ajo_circles/src/constants.rs](../programs/ajo_circles/src/constants.rs:6). Add on-chain config fields and tests. |
| Pause switch | FAIL | No pause field or pause checks exist in [programs/ajo_circles/src/state.rs](../programs/ajo_circles/src/state.rs:3) or the instruction modules. Add a pause policy that cannot block user recovery actions. |
| Upgrade authority | FAIL | The deployed upgrade authority is the configured deployer key according to [STATUS.md](../STATUS.md:15), not a multisig. Transfer only after a new deployment and verification runbook. |
| Config/admin authority | FAIL | Config stores `admin` but has no setter or operational admin instruction in [programs/ajo_circles/src/instructions/init_config.rs](../programs/ajo_circles/src/instructions/init_config.rs:19). Define a multisig-compatible authority model. |
| Real USDC mint | FAIL | The repository is configured around a devnet test mint in [.env.example](../.env.example:5), [README.md](../README.md:17), and [STATUS.md](../STATUS.md:17). Verify and pin the mainnet mint and decimals in a separate environment. |
| Environment separation | FAIL | Environment variables only name RPCs and test-mint/faucet settings in [.env.example](../.env.example:1). There is no cluster, program ID, mint, or startup cross-check preventing mixed devnet/mainnet values. |
| CI | FAIL | There is no `.github` workflow in the repository, and root scripts only provide local format, SDK test, and devnet commands in [package.json](../package.json:4). Add build, test, lint, app build, and release safety checks. |
| Monitoring and incident response | FAIL | No status route, Sentry integration, alerting, indexer lag monitor, relayer balance monitor, or runbook is present. [STATUS.md](../STATUS.md:39) also says deployment and browser flows are unverified. |
| Secrets handling | FAIL for mainnet | Tracked files avoid actual secret values, `.gitignore` excludes `.env.local` and `.devnet`, and the example uses placeholders in [.gitignore](../.gitignore:9) and [.env.example](../.env.example:12). There is no rotation, secret scanning, production key separation, or multisig procedure. |
| Independent review | FAIL | [docs/SECURITY.md](SECURITY.md:3) and [STATUS.md](../STATUS.md:39) say the program is unaudited. Do not treat passing local tests as an audit. |
| Browser end-to-end flow | FAIL | No Step 1, 2, or 4 app flow has been signed from a browser wallet, per [STATUS.md](../STATUS.md:39). |

## Recommended acceptance gate

Do not expose real USDC until every checklist item above is resolved, the all-default and property-test decisions are explicit, a reviewer has inspected the hardened program, a multisig controls upgrade and config authority, and the devnet rehearsal has exercised the exact production-shaped environment.
