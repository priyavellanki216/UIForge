# UIForge Design Specification

## Visual direction

UIForge uses a quiet editorial workspace: warm paper, ink-black typography, a cobalt interaction accent, and soft lavender/cyan preview surfaces. The intent is to keep the component under inspection visually dominant while the inspector remains calm and legible.

## Responsive states

| Context | Implemented behavior |
| --- | --- |
| Desktop | Three-column layout: catalog, live preview, inspector. |
| Tablet | Two-column stage with the inspector moved below the preview. |
| Mobile | Horizontal component catalog, stacked stage and inspector, compact viewport controls. |
| Hover | Catalog rows and primary actions gain color, elevation, or a small lift. |
| Focus | Native controls receive a high-contrast cobalt focus ring. |
| Disabled | Button controls remain visible but are muted and non-interactive. |
| Loading | Button preview replaces its icon with a spinner and disables the action. |

## Component notes

The catalog exposes nine preview patterns. The Button preview demonstrates the richest configuration surface, while the other previews keep their controls close to the pattern they demonstrate: fields are edited directly, tabs change their active panel, the modal opens a confirmation dialog, the toast dismisses and restores, the table filters rows, and the navigation preview toggles its mobile menu affordance.

## Accessibility intent

The implementation favors native HTML controls and semantic landmarks. Custom toggles expose `aria-pressed`; tab buttons expose `role="tab"` and `aria-selected`; the modal uses `role="dialog"` and `aria-modal`; the table has a caption and scoped headers; and all controls have visible text or accessible labels.
