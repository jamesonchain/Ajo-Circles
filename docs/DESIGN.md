# Ajo Circles design system

The frontend is mobile first at 360px, 390px, and 430px, then expands to a centered 1100px content canvas at desktop widths. The existing wallet hooks and API routes remain available while the new shell uses mock data from `app/app/lib/mock.ts`.

## Tokens

The source of truth is `app/app/globals.css`, with matching names exposed in `app/tailwind.config.ts`.

- Background: `#FFFFFF`
- Surface: `#F6F3EC`
- Card: `#FFFFFF`, border `#ECE7DB`, soft shadow
- Ink: `#14130F`
- Muted: `#6B675C`
- Primary: `#F2B233`, pressed `#D99A1C`
- Success: `#1F9D63`, for small chips and icons
- Warning: `#E8A317`
- Danger: `#D2502B`
- Info: `#3D5AFE`
- Circle tints: sand, peach, sky, lilac, mint, and rose
- Dark mode: background `#0E0D0A`, surface `#17150F`, card `#1F1C14`, ink `#F7F3E8`

Typography uses `next/font` with Bricolage Grotesque for display text and Inter for body text. Money values use tabular numerals. Spacing follows a 4px grid. Cards use 20px radius and buttons use 14px radius. Interactive controls have a minimum 44px target. Standard motion is 200ms and bottom sheets use 320ms. Reduced-motion preferences disable non-essential movement.

## Shared components

All shared primitives live in `app/app/components/ui/index.tsx`:

- `Button`, `Chip`, `Avatar`, `Money`
- `ProgressRing`, `PotMeter`, `RoundTimeline`
- `MemberRow`, `CircleCard`, `StatCard`
- `BottomSheet`, `Modal`, `Toast`
- `EmptyState`, `Skeleton`, `Stepper`, `SegmentedControl`, `ShareCard`

Feature compositions live in `app/app/components/features.tsx`. `AppShell` owns the responsive top bar, desktop sidebar, mobile bottom tab bar, and account-sheet entry point. `StateView` provides development-only loading, empty, and error previews through `?state=loading`, `?state=empty`, and `?state=error`.

## Screen map

Public screens:

- `/` landing
- `/learn`
- `/join/[address]` invite preview
- `/score/[address]` public score
- `/terms`, `/risk`, `/status`

App screens:

- `/app` home
- `/app/circles` and `/app/circles/[address]`
- `/app/explore`
- `/app/create`
- `/app/money`
- `/app/activity`
- `/app/score`
- `/app/settings`
- `/app/help`

The new screens are intentionally mock-driven until the later data-layer step replaces the mock read model with indexed and direct onchain reads. A disconnected state is represented by `?wallet=disconnected` and contains no personal circle data.
