# label

2026-12-08 — transformation engine (legacy `new-york`): migrated without replacing local styles.

## Changed

- `packages/ui/src/components/label.tsx` — Replaced the Radix Label with native `label` markup, forwarding `htmlFor`.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

Form field IDs and labels were not rewritten.

## Behavior changes

Native label behavior replaces Radix’s pointer bookkeeping.

## Verify by hand

- Click a sign-in and new-draft label; confirm focus reaches the intended field.
