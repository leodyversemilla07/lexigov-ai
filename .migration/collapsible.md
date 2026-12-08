# collapsible

2026-12-08 — transformation engine (legacy `new-york`): migrated without replacing local styles.

## Changed

- `packages/ui/src/components/collapsible.tsx` — Switched to Base UI’s Root/Trigger/Panel while retaining the wrapper exports.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

No app usage of the old primitive-specific props was found.

## Behavior changes



## Verify by hand

- Render a collapsible region; toggle via Space and click; verify the expanded state and content visibility.
