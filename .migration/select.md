# select

2026-12-08 — transformation engine (legacy `new-york`).

## Changed

- `packages/ui/src/components/select.tsx` — switched to Base UI Root/Positioner/Popup/List; retained item indicators, scroll arrows, sizes, and wrapper exports.
- `apps/web/src/` — supplied option labels to Base UI where the display label differs from the stored value. Static lists used in both places are shared. This covers workspace, filters, draft and version pickers, forms, workflow, organization roles, and official export settings.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

Option values, disabled options, form callbacks, and the draft metadata shown inside the compliance and export menus were preserved.

## Behavior changes

- The single-select wrapper maps an empty string to Base UI's no-selection state and does not send null to existing form callbacks.
- The closed compliance and export draft pickers show the draft title; the open lists still show title and metadata.
- The old `position` prop is replaced by `alignItemWithTrigger`; no consumer specified `position`.

## Verify by hand

- Verify initial text and placeholders before opening selects, including for asynchronous draft and version lists.
- Use arrow keys to highlight and Enter to select. Verify Escape closes without changing the value and returns focus to the trigger.
- In the official export dialog, select a paper size and close the popup. Verify the dialog stays open and the chosen label is shown.
