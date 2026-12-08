# breadcrumb

2026-12-08 — transformation engine (legacy `new-york`): migrated without replacing local styles.

## Changed

- `packages/ui/src/components/breadcrumb.tsx` — Replaced the polymorphic anchor with Base UI `useRender`. `apps/web/src/components/header.tsx` now supplies the Next.js link through `render`.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

Breadcrumb list, ellipsis, separators, and current-page styling remain unchanged.

## Behavior changes



## Verify by hand

- Navigate to a nested draft page, tab through its breadcrumb, and confirm the final crumb isn’t exposed as a link.
