<!--
Short, actionable instructions for AI coding agents working on this repository.
Keep this file concise (20-50 lines). Reference real files and concrete commands.
-->

# Copilot instructions for 3DPortofolio

This repo is a single Vite + React app at the repo root.
Keep changes small, local, and reproducible. Prioritize performance across devices—minimize bundle size, reuse assets, and test on slower hardware when possible.

- Project entry points
  - Frontend: `src/main.tsx` -> `src/App.tsx`. Vite serves the app using `index.html`.
  - Build: `scripts` in `package.json` (see scripts section below).

- Important scripts (run from repo root)
  - dev: `pnpm dev` (runs `vite` with HMR).
  - build: `pnpm build` (runs `tsc -b && vite build`).
  - lint: `pnpm lint` (runs `eslint .`).
  - preview: `pnpm preview` (runs `vite preview`).

- Key tooling/config
  - Vite config: `vite.config.ts` uses `@vitejs/plugin-react-swc` (SWC-based fast refresh).
  - TypeScript: `tsconfig.app.json` and `tsconfig.node.json` — strict TS config with `noEmit`; builds call `tsc -b` first.
  - Styling: `tailwind.config.js` + `postcss.config.js` at repo root. Tailwind content is empty by default — add globs if you add CSS utility usage outside `src`.

- Conventions and patterns to follow
  - Keep UI code inside `src/`. Small components live next to their styles/assets (see `src/assets/*.svg`).
  - Use modern React APIs: functional components + hooks (example: `useState` in `src/App.tsx`).
  - Import CSS from entry points (see `src/main.tsx` importing `index.css`).
  - Type-checking: code assumes strict TypeScript; prefer explicit types on exported props and functions.
  - Performance: prefer lazy loading for heavy components, memoize expensive calculations, and keep texture/media assets optimized.

- Integration/external dependencies
  - Uses React 19 and Vite 7 with SWC plugin. No backend/service code discovered in this workspace.
  - Package manager: `pnpm` with `pnpm-lock.yaml`.

- Examples of actionable edits
  - To add a new component: create `src/components/MyComponent.tsx`, export default, update `src/App.tsx` to import it, run `pnpm dev` to verify HMR.
  - To add Tailwind classes: update `tailwind.config.js` content globs to include `src/**/*.{ts,tsx,css}` and rebuild dev server.

- Performance checks before submitting
  - Run `pnpm build` to ensure bundles remain lean; inspect output sizes if something grows unexpectedly.
  - Run `pnpm lint` to ensure no linting errors.
  - Test interactions on mobile or throttled network via browser devtools to confirm smooth 3D rendering.

- What not to change without confirmation
  - Do not replace `vite` with another bundler or remove `tsc -b` from `build` without explicit instruction — TypeScript build step is intentional.
  - Don't modify `package.json` React versions without explicit instruction.

