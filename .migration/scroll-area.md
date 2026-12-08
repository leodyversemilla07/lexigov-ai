# scroll-area

2026-12-08 — transformation engine (legacy `new-york`): migrated without replacing local styles.

## Changed

- `packages/ui/src/components/scroll-area.tsx` — Switched to Base UI Root/Viewport/Scrollbar/Thumb/Corner with the existing classes.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

ScrollArea consumers passed no Radix-only visibility props.

## Behavior changes

Scrollbar visibility and timing follow Base UI’s defaults.

## Verify by hand

- Scroll a long AI draft and an export preview with a wheel, touch and keyboard; confirm content remains reachable.
