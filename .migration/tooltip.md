# tooltip

2026-12-08 — transformation engine (legacy `new-york`).

## Changed

- `packages/ui/src/components/tooltip.tsx` — Migrated Tooltip to Base UI Portal/Positioner/Popup with the original color scheme and arrow. `packages/ui/src/components/sidebar.tsx` now uses `delay` and `render`.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

Sidebar tooltip text and mobile visibility rules remain unchanged.

## Behavior changes

Positioning options go on Positioner; timings use Base UI’s delay API.

## Verify by hand

- Collapse the desktop sidebar and check tooltips on both hover and keyboard focus. Confirm they are hidden in the expanded and mobile sidebar.
