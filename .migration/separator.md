# separator

2026-12-08 — transformation engine (legacy `new-york`): migrated without replacing local styles.

## Changed

- `packages/ui/src/components/separator.tsx` — Switched to Base UI’s Separator and retained the orientation-based sizing.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

Consumers using the default orientation were not edited.

## Behavior changes

Base UI does not offer the Radix `decorative` prop; the separator is exposed with its primitive role.

## Verify by hand

- Check horizontal card dividers and the vertical divider in the app header.
