# avatar

2026-12-08 — transformation engine (legacy `new-york`): migrated without replacing local styles.

## Changed

- `packages/ui/src/components/avatar.tsx` — Switched Root, Image and Fallback to Base UI while retaining size, group and badge styles.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

No delay-related props were present at call sites.

## Behavior changes



## Verify by hand

- Check the account avatar with both a valid and broken image URL; verify its fallback initials.
