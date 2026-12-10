# BudgetEase starter

Build a student budgeting app in three stages. Start with the API, connect it to PostgreSQL through the Next.js backend, then build the React interface.

## Set up the project

Use Node.js 22.22.2 or newer in the 22.x series, 24.15.0 or newer in the 24.x series, or 26 or newer. Install Docker with the Compose plugin and start Docker before running the database commands.

1. Run `npm install` from this folder.
2. Copy `.env.example` to `.env.local` using your editor or file manager. Next.js loads `.env.local` automatically.
3. Run `npm run db:up` and wait for PostgreSQL to become healthy.
4. Run `npm run dev` and open [localhost:3000](http://localhost:3000). The page should display **BudgetEase**.

The development database listens on `127.0.0.1:5434`, so it can run alongside the original BudgetEase database on port 5432. Run `npm run db:down` to stop it. Compose preserves development data in a named volume.

## 1. Build the API

In this project the API lives in Next.js App Router route handlers. Start with `src/app/api/income/route.ts` and export a `GET` handler that returns an empty JSON array. Open [localhost:3000/api/income](http://localhost:3000/api/income) to verify routing. Then add the remaining handlers as you work through each resource.

| Route | Methods | Behavior |
| --- | --- | --- |
| `/api/income` | GET, POST | List or create income sources |
| `/api/income/[id]` | PUT, DELETE | Update or delete an income source |
| `/api/expenses` | GET, POST | List or create expenses |
| `/api/expenses/[id]` | PUT, DELETE | Update or delete an expense |
| `/api/savings` | GET, POST | List or create savings goals |
| `/api/savings/[id]` | PUT, DELETE | Update or delete a savings goal |
| `/api/savings/[id]/deposit` | POST | Add the submitted amount to a savings goal |

## 2. Connect Next.js to PostgreSQL

Create `src/lib/db.ts` and configure a server-side `pg` connection pool using `DATABASE_URL`. Create tables for income sources, expenses, and savings goals. Replace the placeholder income response with a query, then add writes, request validation, and error responses. Use parameterized queries for values received from requests. Keep the connection string and database module on the server.

Verify the full path by creating an income source through the API and checking that a subsequent GET returns it. Then repeat for expenses and savings goals.

## 3. Build the React app

Use `src/app/page.tsx` as the entry point. Add interactive client components for income, expenses, and savings, then build the dashboard. Use Redux Toolkit async thunks to call the same-origin `/api/…` routes and track loading and error states. The dependencies for Material UI, Redux Toolkit, and Recharts are already in `package.json`.

## Checks and tests

- `npm run lint` checks the TypeScript source.
- `npm run build` builds the production app. Run `npm run start` after building to serve it.
- Add unit and component tests under `src/` as `*.test.ts` or `*.test.tsx`, then run `npm run test:run`.
- After adding browser tests under `e2e/`, run `npx playwright install chromium`, `npm run db:test:up`, and `npm run test:e2e`. Playwright serves the production build on port 3100 and uses a disposable PostgreSQL database on port 5435. Run `npm run db:test:down` when done.
