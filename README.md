# yangi

A clean, modern task tracker built with **Vite + React + TypeScript**. Add
tasks, mark them complete, filter by status, and clear completed items. Tasks
persist locally via `localStorage`.

## Requirements

- Node.js 22+
- npm 10+

## Getting started

```bash
npm ci        # install dependencies
npm run dev   # start the dev server at http://localhost:5173
```

## Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the Vite dev server (port 5173)        |
| `npm run build`     | Type-check and build for production (`dist`) |
| `npm run preview`   | Preview the production build                 |
| `npm run lint`      | Lint with ESLint                             |
| `npm run typecheck` | Type-check with `tsc`                        |
| `npm test`          | Run the Vitest unit/component test suite     |

## Project structure

```
src/
  App.tsx        # Main UI: composer, filters, list, footer
  useTodos.ts    # State + localStorage persistence hook
  todos.ts       # Pure model helpers (create/filter/count)
  *.test.tsx     # Vitest + Testing Library tests
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment: it
runs `npm ci` on setup and launches `npm run dev` in a persistent `dev`
terminal, exposing port `5173`.
