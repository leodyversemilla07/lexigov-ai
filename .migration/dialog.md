# dialog

2026-12-08 — transformation engine (legacy `new-york`).

## Changed

- `packages/ui/src/components/dialog.tsx` — Replaced Radix Root/Content/Overlay with Base UI Dialog Root/Popup/Backdrop. The optional footer close control now uses `render`.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

The controlled official export dialog and options were not rewritten.

## Behavior changes

Opacity and scale transitions now use Base UI transition attributes.

## Verify by hand

- Open and close the official export dialog via its close button, Escape and backdrop; check focus restoration. The existing export dialog test passed.
