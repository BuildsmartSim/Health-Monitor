# MovieMind – 7-Card Read

MovieMind runs a seven-card “vibe test” that produces three calibrated movie recommendations: Primary, Adjacent, and Wildcard. This project ships with a local mock API so you can develop and evaluate the end-to-end flow offline.

## Requirements
- Node.js 18+
- npm 9+ (or any compatible package manager)

## Getting Started

Install dependencies:

```bash
npm install
```

Start both the Vite dev server and the mock API (in separate terminals):

```bash
npm run mock:server
```

```bash
npm run dev
```

- Front-end: http://localhost:5173
- Mock API: http://localhost:4173

The Vite dev server proxies `/api` requests to the mock API automatically.

## Building for Production

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
/moviemind
  README.md
  index.html
  vite.config.ts
  tailwind.config.ts
  /public
  /src
    /components
    /pages
    /lib
    /store
  /server
  /design
```

Key areas:
- **`src/lib/questionBank.ts`** – Canonical card copy and tie-breaker variants.
- **`src/lib/api.ts`** – Fetch wrappers for the mock API.
- **`src/components`** – Shared UI elements (buttons, progress bar, cards).
- **`src/pages`** – Entry, Test Runner, and Reveal experiences.
- **`server/mockServer.ts`** – Express mock server implementing the API contract.
- **`design/tokens.md`** – Source of truth for color, spacing, radius, and typography tokens.

## Customising Copy & Tokens
- Edit the 7-card prompts or acknowledgement strings in `src/lib/questionBank.ts`.
- Update design tokens (colors, spacing, typography) in `design/tokens.md` and Tailwind configuration (`tailwind.config.ts`).
- Tailwind utilities reference the CSS variables defined in `src/index.css`.

## Swapping in a Real API
- Replace the endpoints in `src/lib/api.ts` with calls to your production services.
- Remove the `server/mockServer.ts` process and update `vite.config.ts` proxy targets if the base URL changes.
- Ensure the real API respects the same payload shapes defined in `src/lib/types.ts`.

## Accessibility & QA Checklist
- Keyboard controls: A/B, arrow keys, Enter (select), Esc (exit confirm).
- Prompts announce via `aria-live` polite regions.
- Acknowledgements rotate with special lines at halfway (card 4) and completion (card 7).
- Reveal screen shows responsive cards with Seen / Not for me / Save actions that replace individual titles.
- “Show another set” and “Refine” fetch fresh trios from the mock API.
