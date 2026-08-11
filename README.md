# Fitness Tracker React — Phase 2

This phase adds the actual member input workflow and editable progress history.

## Included
- React + TypeScript + Vite
- React Router
- Zustand
- TanStack Query
- Axios foundation
- Mock service/data layer
- Member dashboard
- Today's Progress tracker
- Editable Progress History
- Admin overview
- Fitness calculations and daily scoring
- Responsive mobile-first UI

## Install

```bash
npm install
npm run dev
```

## Demo
Member: `member@example.com`
Admin: any email containing `admin`

No real passwords are used.

## Daily tracker
Member navigation:
- Overview
- Today's Progress
- History

The Today page creates a record for the selected date. If a record already exists for that date, it loads it for editing. History exposes an Edit action for every saved record.

## Important prototype behavior
Mock data is in-memory only. Refreshing the browser resets changes. This intentionally mirrors an API service boundary so the mock implementation can later be replaced with a real backend.

## Architecture
Components/pages -> React Query -> service layer -> mock data.

Business calculations live in `src/utils/fitness.ts` and rules live in `src/constants/fitnessRules.ts`.

## Quick Start

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

### Mock Accounts

- Member: `member@example.com`
- Admin: `admin@example.com`

This prototype uses mock/in-memory data. Changes are not persisted after a full page refresh.

## GitHub

The repository intentionally does not include `node_modules`, build output, environment files, or local caches.

After cloning:

```bash
npm install
npm run dev
```


## Development and GitHub Pages

Development uses `/` and GitHub Pages production uses `/FitLoop/` automatically.

```bash
npm install
npm run dev
```

For GitHub Pages, set **Settings → Pages → Source → GitHub Actions** and push to `main`.

The production base path is configured in `.env.production`.
