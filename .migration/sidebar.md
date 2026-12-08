# sidebar

2026-12-08 — transformation engine (legacy `new-york`).

## Changed

- `packages/ui/src/components/sidebar.tsx` — switched polymorphic labels and menu controls to Base UI `useRender`; dropdown trigger styling uses `data-popup-open`.
- `apps/web/src/components/app-sidebar.tsx` and `apps/web/src/components/nav-main.tsx` — supplied Next.js anchors via `render`, preserving link semantics.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

Desktop collapse state, persisted preferences, active route styling, and mobile sheet controls were retained.

## Behavior changes

Tooltips are disabled on mobile and while the desktop sidebar is expanded, rather than opening a hidden popup.

## Verify by hand

- Toggle desktop collapse, reload to check persistence, and tab to each visible navigation link. Verify its active state and collapsed tooltip.
- In mobile view, open the sidebar, follow a navigation link, and verify the sheet closes. Check Escape and backdrop dismissal.
