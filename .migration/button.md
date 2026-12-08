# button

2026-12-08 — transformation engine (legacy `new-york`): migrated to the Base UI Button primitive without replacing local variants.

## Changed

- `packages/ui/src/components/button.tsx:1` — retained the existing variants, sizes and slots; replaced Slot composition with the primitive's `render` API.
- `packages/ui/package.json` and `pnpm-lock.yaml` — installed Base UI alongside Radix for the migration.
- `apps/web/src/components/ButtonLink.tsx` — style native Next.js anchors with the same variants, without Base UI button semantics.
- `apps/web/src/app/(protected)/compare/page.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/(protected)/compliance/_components/compliance-view.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/(protected)/dashboard/page.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/(protected)/drafts/[id]/page.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/(protected)/drafts/[id]/preview/page.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/(protected)/drafts/page.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/(protected)/export/_components/export-manager.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/(protected)/templates/_components/templates-list.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/not-found.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/app/verify/page.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/components/header.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/components/home-auth-actions.tsx` — use `ButtonLink` for navigation.
- `apps/web/src/components/new-draft-form.tsx` — use `ButtonLink` for navigation.

The button wrapper has no remaining Radix import.

## Left alone

- Native buttons and existing loading, disabled, and submit behavior were not deliberately restyled. Unrelated primitives and the Sonner wrapper were not changed here.

## Behavior changes

- Base UI defaults an untyped native button to `type="button"`; forms must explicitly use `type="submit"` for submission controls.

## Verify by hand

- Tab to a landing-page or draft action link, then press Enter and confirm navigation. Verify the element is an anchor, not a nested button.
- Submit a sign-in or draft form with the button and Enter; verify loading and disabled states still prevent repeat actions.
