# badge

2026-12-08 — transformation engine (legacy `new-york`): migrated without replacing local styles.

## Changed

- `packages/ui/src/components/badge.tsx` — Replaced the Radix Slot with Base UI `useRender` and kept the badge variants and slot attributes.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

No app usage of the old `asChild` prop was found.

## Behavior changes



## Verify by hand

- Check a status badge and an icon badge in the draft list; confirm size, contrast, and alignment.
