# Radix UI to Base UI

2026-12-08 — all 14 Radix-backed wrappers and their consumers were migrated directly on `main`. Next.js and NestJS are unchanged.

## Components

- [Button](button.md), [Badge](badge.md), [Breadcrumb](breadcrumb.md), [Label](label.md), [Avatar](avatar.md), [Collapsible](collapsible.md), [Separator](separator.md), [Scroll Area](scroll-area.md)
- [Dialog](dialog.md), [Sheet](sheet.md), [Tooltip](tooltip.md), [Select](select.md), [Dropdown Menu](dropdown-menu.md), [Sidebar](sidebar.md)

The migration retained the existing wrapper exports where possible, custom Tailwind classes, and the application's route and form behavior. Navigation uses native anchors, form actions use the Base UI Button primitive, and floating components use Base UI's popup, positioning, and transition APIs. The native Label wrapper no longer needs a primitive dependency. Non-Radix wrappers, including Sonner, were left alone.

## Dependencies and shadcn

- `packages/ui/package.json` uses `@base-ui/react` `^1.9.0`. The direct `radix-ui` dependency was removed from both `packages/ui/package.json` and `apps/web/package.json` and the workspace lockfile was regenerated.
- No source files in `packages/ui/src` or `apps/web/src` still import Radix. Some `@radix-ui/*` packages remain in the lockfile because Prisma Studio depends on them; they are not used by the application's UI wrappers.
- `apps/web/components.json` still uses the legacy `new-york` style, which has no matching Base UI preset. Changing the preset would change the design. Running `shadcn add` with the current config can reintroduce Radix; add Base UI wrappers manually or choose a Base UI preset before regenerating components.

## Verification

- Pre-migration and post-migration `corepack pnpm build --env-mode=loose` both passed with local build environment values.
- Frozen install, repo lint, and the regular test suite passed on Node 24.22.3. All 405 tests passed, including three new tests for navigation semantics, Select labels and values, and menu keyboard focus.
- Browser visual checks and API end-to-end tests were not run. No database migrations were run.
