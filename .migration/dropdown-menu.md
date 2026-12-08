# dropdown-menu

2026-12-08 — transformation engine (legacy `new-york`).

## Changed

- `packages/ui/src/components/dropdown-menu.tsx` — switched to Base UI Menu's positioned popup, submenu, indicators, and highlighted states. Added `DropdownMenuLinkItem` for navigation.
- `apps/web/src/components/app-sidebar.tsx` and `apps/web/src/app/(protected)/drafts/page.tsx` — composed triggers with `render`, switched navigation entries to LinkItem, and grouped the account menu label.

The wrapper and its changed call sites have no remaining Radix import.

## Left alone

Menu destinations, sign-out behavior, local colors, and placement were retained.

## Behavior changes

Navigation entries use Base UI's LinkItem to preserve anchor semantics and modifier-click behavior. Positioning props go on Positioner; `data-highlighted` styles mouse and keyboard highlighting.

## Verify by hand

- Use arrow keys and Enter in the draft actions and account menus; verify the selected link navigates. Check modifier-click and Escape.
- Verify menu placement near screen edges and focus restoration on close. Check that signing out still navigates to the landing page.
