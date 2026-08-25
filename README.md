# UIForge

## Project description

**UIForge** is intended to be a compact, responsive React component playground for configuring and previewing reusable UI components. The requested catalog includes buttons, inputs, selects, modals, tabs, cards, toasts, data tables, and responsive navigation, with a small MobX store for selected component, theme, viewport, and component configuration.

This repository is currently an **audit handoff rather than a runnable implementation**. The `main` branch contains only this README plus repository hygiene files added during the final submission audit. No application source, dependency manifest, lockfile, tests, screenshots, or runtime configuration was present in the repository at audit time. The documentation below distinguishes the intended product from what is actually verifiable.

> **Submission status:** Not ready for a software-engineering submission until the UIForge application source is restored or implemented and the validation commands below pass.

## Key features

The intended feature set is deliberately small:

| Area | Intended behavior | Repository status |
| --- | --- | --- |
| Component playground | Select a component and configure its supported states | Not implemented in the audited tree |
| Live preview | Reflect configuration changes immediately | Not implemented in the audited tree |
| Responsive preview | Switch between desktop, tablet, and mobile viewports | Not implemented in the audited tree |
| Component states | Document and demonstrate hover, focus, disabled, and loading states | Not implemented in the audited tree |
| State management | Use MobX for shared playground state and local React state for local concerns | Not implemented in the audited tree |
| Design documentation | Capture desktop, tablet, mobile, hover, focus, disabled, and loading specifications | Not present in the audited tree |

## Architecture

The following diagram describes the **intended** architecture from the product brief. It is not a claim that these modules currently exist in this repository.

```mermaid
flowchart TD
  App[Next.js application shell] --> Layout[Playground layout]
  Layout --> Catalog[Component catalog]
  Layout --> Controls[Configuration controls]
  Layout --> Preview[Live responsive preview]
  Controls --> Store[MobX UI store]
  Store --> Catalog
  Store --> Preview
  Preview --> Components[Reusable React components]
  Components --> Styles[CSS design tokens and responsive styles]
  Docs[Design specifications] -. informs .-> Components
```

A restored implementation should keep the component catalog, controls, preview, and store separate. Component-specific configuration should be typed, while transient concerns such as an individual input's focus state should remain local to the relevant component unless they are intentionally part of the playground model.

## Technology stack

| Technology | Intended role | Audited status |
| --- | --- | --- |
| Next.js | React application framework and build/runtime conventions | Not verifiable; no `package.json` or source present |
| React | Component composition and interactive previews | Not verifiable |
| TypeScript | Typed component props, configuration models, and store contracts | Not verifiable |
| MobX | Small shared UI store for selection, theme, viewport, and configuration | Not verifiable |
| Yarn | Dependency installation and project scripts | Not verifiable; no `package.json` or `yarn.lock` present |
| Webpack customization | Narrow, documented project-specific customization only | Not verifiable |
| Babel customization | Minimal configuration only where justified | Not verifiable |
| HTML5 and CSS3 | Accessible markup and responsive styling | Not verifiable |

## Screenshots

No screenshots are included because the audited repository contains no runnable application from which to capture them. Adding screenshots before the implementation exists would be misleading. Once the application is restored, add current desktop, tablet, and mobile captures under `screenshots/` and link them here with the exact viewport sizes used.

## Setup instructions

### Current repository audit checkout

```bash
git clone https://github.com/priyavellanki216/UIForge.git
cd UIForge
git status
```

The checkout is expected to contain repository documentation and hygiene files only at the current audited revision.

### Application setup

An application cannot currently be installed or started from this repository because the required `package.json`, lockfile, source tree, and scripts are absent. Do not claim that `yarn install`, `yarn dev`, or `yarn build` works until those files have been restored and the commands have been run from a clean clone.

## Commands

The following commands are the required target workflow for a restored implementation. They are documented as acceptance criteria, not as verified results for the current revision.

| Command | Purpose | Current result |
| --- | --- | --- |
| `yarn install --frozen-lockfile` | Reproducibly install dependencies | Not a valid app install: Yarn 1 exits successfully as a no-op and creates an empty `node_modules/` because no `package.json` exists |
| `yarn dev` | Start the development server | Blocked: no application or script |
| `yarn lint` | Run static code-quality checks | Blocked: no application or script |
| `yarn test` | Run unit/component tests | Blocked: no application or script |
| `yarn test:e2e` | Run end-to-end tests | Blocked: no application or script |
| `yarn typecheck` | Compile TypeScript without emitting files | Blocked: no TypeScript configuration or script |
| `yarn build` | Create a production build | Blocked: no application or script |

## Testing instructions

For a restored implementation, tests should cover the highest-value user workflow rather than implementation details: selecting a component, changing a typed control, observing the preview update, switching viewport, and exercising keyboard-accessible interactions such as modal open/close and tab navigation. Unit tests should cover store transitions and configuration defaults. End-to-end tests should run against a clean development or production server and should include at least desktop and narrow viewport checks.

No tests were executed for the current revision because no test runner, source files, or test files are present.

## Design decisions

The product should remain a focused component playground rather than a general-purpose design system. Shared state belongs in MobX only when it crosses component boundaries: selected component, theme, viewport, and persisted configuration. Local component interaction state should remain in React state. Configuration controls should be generated from explicit typed definitions only when doing so reduces duplication without hiding the component contract.

Responsive behavior should be demonstrated in the preview itself, not only by shrinking the outer page. Every interactive control should have a visible focus style, an accessible name, and a keyboard path. The implementation should document any Webpack or Babel customization precisely and should not imply that the entire Next.js toolchain was replaced.

## Performance considerations

No performance measurements are reported because no application bundle or runtime exists in the audited revision. A restored implementation should avoid rendering unrelated previews when configuration changes, keep preview configuration stable, avoid unnecessary effects, and use the framework's normal production build. Any performance claim should include the command, environment, and date used to measure it.

## Security

The repository currently contains no application secrets, API keys, credential-bearing environment files, or API integration code. The committed `.env.example` intentionally contains no secrets and documents that no environment variables are currently required. Future integrations must use server-side secrets where appropriate, validate external input, and keep real `.env` files untracked.

## Limitations and known blockers

The repository cannot currently demonstrate the requested product because the implementation is absent. The principal blocker is not a code defect that can be safely fixed during an audit; it is missing project content. As a result, architecture, TypeScript, React behavior, API integration, state management, responsive design, accessibility, testing, build output, dependency health, runtime errors, and screenshots are **not verifiable** at this revision.

The repository is therefore intentionally marked **not ready for GitHub submission to a hiring manager** until the source tree and its reproducible validation workflow are present.

## References

[1]: https://nextjs.org/docs Next.js documentation
[2]: https://react.dev/ React documentation
[3]: https://mobx.js.org/ MobX documentation
[4]: https://classic.yarnpkg.com/en/docs/cli/install Yarn install documentation
