# sheet

2026-12-08 — transformation engine (legacy `new-york`).

## Changed

- `packages/ui/src/components/sheet.tsx` — Migrated Sheet to Base UI Dialog with Backdrop and Popup. Kept its four slide directions and optional close button.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

The mobile sidebar’s controlled open state was not edited.

## Behavior changes

Sheet translation and backdrop fade use Base UI transition attributes.

## Verify by hand

- At mobile width, open the navigation sheet and close it via Escape and outside press. Check focus and all sheet edges.
