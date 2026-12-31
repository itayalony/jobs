# Jobs

A React (Create React App, TypeScript) client with an Express API backed by PostgreSQL.
Login uses GitHub OAuth.

- `src/`: the React client
- `server/`: the Express API (`server/index.js`)
- `scripts/`: the database schema (`DDL.sql`), seed data (`data.sql`) and `setup.sh`

## Prerequisites

- Node.js 14 or 16 and npm. `react-scripts` 3.4.1 does not run on Node 17+ as is;
  on newer Node, prefix the client commands with `NODE_OPTIONS=--openssl-legacy-provider`.
- PostgreSQL, running, with the client tools (`psql`, `createdb`, `dropdb`) on your `PATH`.
- A GitHub OAuth app whose callback URL is `http://localhost:3001/auth/callback`.

## Setup

```sh
npm install
cp example.env .env
```

Edit `.env`:

- `PG_USERNAME`, `PG_PASSWORD`, `PG_HOST`, `PG_PORT`, `PG_DB`: your PostgreSQL connection.
- `OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`: your GitHub OAuth app.
- `SESSION_SECRET`: any random string.

Keep comments on their own lines in `.env`: `dotenv` 8 does not strip inline
comments, so `KEY=value # comment` is read as `value # comment`.

Create the database. This **drops** the `PG_DB` database if it exists, then loads the
schema and the seed data. Run it from the `scripts/` directory, because it loads
`DDL.sql` and `data.sql` by relative path:

```sh
cd scripts
PG_USERNAME=postgres PG_PASSWORD=postgres PG_HOST=localhost PG_DB=jobs bash setup.sh
cd ..
```

`setup.sh` does not read `.env`; pass the `PG_*` variables as shown (they default to
`postgres` / `postgres` / `localhost` / `jobs`). It does not read `PG_PORT` and uses the default port 5432.

## Development

```sh
npm run dev
```

This runs the API (`npm run server`, port 3001) and the client (`npm start`, port 3000)
together. You can also run them in two terminals with `npm run server` and `npm start`.
Use `npm run debug` instead of `npm run server` to start the API with the Node inspector.

Open http://localhost:3001. With `NODE_ENV=development` the API proxies the client from
`WEBAPP_URL`, and the GitHub login callback returns to port 3001.

## Tests

```sh
npm test
```

This starts Jest in watch mode. There are no tests yet. For a single non-interactive run:

```sh
CI=true npm test -- --passWithNoTests
```

## Production build

```sh
npm run build
```

This writes the client to `build/`. When `NODE_ENV` is not `development`, the API serves
static files from `STATIC_FILES_LOCATION`, relative to `server/` (default `../build`):

```sh
NODE_ENV=production node server/index.js
```
