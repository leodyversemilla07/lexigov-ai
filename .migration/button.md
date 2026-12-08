# button

2026-12-08 — transformation engine (legacy `new-york`): migrated to the Base UI Button primitive without replacing local variants.

## Changed

- `packages/ui/src/components/button.tsx:1` — retained the existing variants, sizes and slots; replaced Slot composition with the primitive's `render` API.
- `packages/ui/package.json` and `pnpm-lock.yaml` — installed Base UI alongside Radix for the migration.
- `apps/web/src/app/(protected)/compare/page.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/(protected)/compliance/_components/compliance-view.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/(protected)/dashboard/page.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/(protected)/drafts/[id]/page.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/(protected)/drafts/[id]/preview/page.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/(protected)/drafts/page.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/(protected)/export/_components/export-manager.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/(protected)/templates/_components/templates-list.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/not-found.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/app/verify/page.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/components/header.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/components/home-auth-actions.tsx` — migrated button links to `render` with `nativeButton={false}`.
- `apps/web/src/components/new-draft-form.tsx` — migrated button links to `render` with `nativeButton={false}`.

The button wrapper has no remaining Radix import.

## Left alone

- Native buttons and existing loading, disabled, and submit behavior were not deliberately restyled. Unrelated primitives and the Sonner wrapper were not changed here.

## Behavior changes

- Base UI defaults an untyped native button to `type="button"`; forms must explicitly use `type="submit"` for submission controls.

## Verify by hand

- Tab to a landing-page or draft action link, then press Enter and confirm navigation. Verify the element is an anchor, not a nested button.
- Submit a sign-in or draft form with the button and Enter; verify loading and disabled states still prevent repeat actions.
