# UIForge — Responsive React Component Playground

UIForge is a compact component playground for exploring UI states, configuration controls, and responsive behavior in one focused workspace. It is designed for frontend engineers and product designers who want to inspect component decisions quickly without the overhead of a full design-system application.

## Overview

UIForge solves a small but practical problem: component states are often documented separately from the interface they describe. The playground keeps a component catalog, typed inspector controls, and live preview together so a developer can select a pattern, adjust its state, and compare desktop, tablet, and mobile behavior immediately.

The project was built as a deliberately bounded frontend study. It demonstrates reusable React composition, a small MobX shared store, accessible interaction patterns, responsive CSS, and a reproducible Yarn workflow without introducing an API or backend that the playground does not need.

## Key Features

| Feature | What is implemented |
| --- | --- |
| Component catalog | Button, Input, Select, Modal, Tabs, Card, Toast, Data Table, and responsive Navigation previews. |
| Live inspector | Button variant, size, disabled, loading, and icon controls update the preview immediately. Other components expose focused local controls in the preview itself. |
| Responsive preview | Desktop, tablet, and mobile viewport modes are available in the preview frame. |
| Theme switch | Light and dark presentation modes are available from the top bar. |
| Interaction states | Modal confirmation, tabs, toast dismissal/restoration, table filtering, input editing, select changes, and mobile navigation are interactive. |
| Accessibility baseline | Semantic buttons, labels, table headings, dialog roles, tab roles, `aria-selected`, `aria-expanded`, visible focus rings, and reduced-motion support are included. |

## Screenshots

The screenshots below were captured from the local application at real browser viewport sizes and contain no private data.

![UIForge desktop component playground](screenshots/playground-desktop.png)

*Desktop viewport: 1280 × 847.*

![UIForge mobile component playground](screenshots/playground-mobile.png)

*Mobile viewport: 390 × 1309.*

## Demo

**Local development demo.** No public deployment is claimed.

## Tech Stack

| Technology | Role |
| --- | --- |
| Next.js 15 | App Router, development server, and production build pipeline. |
| React 19 | Component composition and interactive UI. |
| TypeScript | Strict types for component names, viewport modes, and playground configuration. |
| MobX and `mobx-react-lite` | Small observable store for cross-component playground state. |
| CSS3 | Design tokens, responsive layouts, state styling, and reduced-motion behavior. |
| Yarn 1 | Dependency installation and scripts; `yarn.lock` is committed. |
| Jest and React Testing Library | Component workflow tests in jsdom. |
| Playwright | Browser smoke tests and screenshot capture. |

## Architecture

![UIForge architecture](docs/architecture.png)

The browser loads the Next.js App Router page, which renders the `AppShell`. The shell coordinates three concerns: the component catalog, the typed inspector controls, and the live preview. Shared selection, viewport, theme, and configuration values live in a single MobX store. Reusable preview components receive the store configuration through typed props and own only their local rendering concerns. There is intentionally no API integration because this is a local component playground rather than a data-backed application.

```mermaid
flowchart TD
  Browser[Browser] --> App[Next.js App Router]
  App --> Shell[AppShell]
  Shell --> Catalog[Component catalog]
  Shell --> Inspector[Typed inspector controls]
  Shell --> Preview[Responsive live preview]
  Inspector --> Store[MobX UI store]
  Store --> Catalog
  Store --> Preview
  Preview --> Components[Reusable preview components]
  Components --> CSS[Responsive CSS design system]
```

The project-specific Webpack customization lives in `next.config.mjs`. It preserves Next.js defaults while adding the `@` project-root alias and asset handling for SVG imports. The Babel configuration is intentionally minimal: `.babelrc` enables the standard `next/babel` preset so the project demonstrates a documented Babel extension without replacing Next.js' build pipeline.

## Project Structure

```text
app/                 Next.js App Router entry points and metadata
components/          App shell and reusable component previews
stores/              Typed MobX UI store
styles/              Global responsive design system and theme tokens
tests/               Jest and React Testing Library workflow tests
e2e/                 Playwright browser smoke test
docs/                Architecture source/render and visual QA notes
screenshots/         Real desktop and mobile captures
public/              Small static public assets, currently empty
```

## State Management

MobX is used only for state that crosses the catalog, inspector, and preview boundaries: the selected component, theme, viewport, and component configuration. The individual preview components receive a typed configuration object and update callback. This keeps the shared model explicit while avoiding a global store for transient concerns that can remain local to a component.

## API Integration

There is **no REST API or external data integration** in the current implementation. All preview content is local and deterministic, so no API keys, runtime credentials, loading requests, or network error states are required. This is intentional: adding a backend would increase scope without improving the component-playground objective.

## Responsive Design

The layout uses a three-column desktop composition with a catalog, central preview stage, and inspector. At tablet widths, the inspector moves below the stage. At mobile widths, the catalog becomes a horizontally scrollable strip, the stage and inspector stack vertically, and the responsive preview retains its viewport controls. Interactive elements use flexible sizing, visible focus styles, and a reduced-motion media query.

## Accessibility

The UI uses semantic landmarks, nav elements, headings, labels, table captions and scoped headers, native form controls, dialog semantics, tab roles, and `aria` state attributes where custom controls are necessary. All interactive controls have accessible text or labels, and the global stylesheet provides a visible keyboard focus ring. The interface also honors `prefers-reduced-motion` for non-essential animation.

## Performance

The implementation keeps the bundle scope small by using only the framework, React, MobX, and test tooling required for this playground. Preview selection is represented by a stable component map, filtering is memoized, and there are no API calls or polling loops. No fabricated bundle-size or runtime performance metrics are reported.

## Testing

The repository contains three Jest component tests covering live button configuration, component selection with a labeled input, and responsive viewport switching. The Playwright smoke test covers the same primary workflow in Chromium against the local development server.

```bash
yarn test
yarn test:e2e
```

The Playwright browser binary must be installed once in a new environment if it is not already available:

```bash
yarn playwright install chromium
```

## Installation

Requirements are Node.js 18.18 or newer and Yarn 1.22.22.

```bash
git clone https://github.com/priyavellanki216/UIForge.git
cd UIForge
yarn install --frozen-lockfile
yarn dev
```

Open `http://localhost:3000` in a browser.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `yarn dev` | Start the Next.js development server. |
| `yarn build` | Create the optimized production build. |
| `yarn start` | Start the production server after `yarn build`. |
| `yarn lint` | Run ESLint with the Next.js Core Web Vitals preset. |
| `yarn typecheck` | Run strict TypeScript checking without emitting files. |
| `yarn test` | Run Jest tests once in band. |
| `yarn test:watch` | Run Jest in watch mode. |
| `yarn test:e2e` | Run Playwright tests against the local dev server. |

## Environment Variables

The application currently requires no environment variables and has no API credentials. `.env.example` is included as a safe template for future non-secret configuration. Do not commit `.env` or `.env.local` files.

## Build

```bash
yarn build
yarn start
```

The project keeps Next.js' standard build pipeline. The only custom build behavior is the documented Webpack alias and SVG asset rule in `next.config.mjs`; `.babelrc` contains only the standard Next.js Babel preset.

## Known Limitations

The playground is intentionally local and illustrative. It does not persist configuration, connect to a remote API, provide a component export format, or implement a production design-token package. The modal closes on backdrop click but does not yet implement a focus trap or Escape-key handler. The mobile component catalog is horizontally scrollable rather than collapsed into a separate menu.

## Future Improvements

Reasonable next steps would be a typed schema-driven control definition for every component, persisted shareable configurations, deeper focus management for overlays, and visual regression snapshots for the preview states. These are not included in the current scope.

## License

This project is licensed under the [MIT License](LICENSE).

## References

[1]: https://nextjs.org/docs Next.js documentation
[2]: https://react.dev/ React documentation
[3]: https://mobx.js.org/ MobX documentation
[4]: https://playwright.dev/docs/intro Playwright documentation
