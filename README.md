<p align="center">
  <img src="./apps/web/src/assets/wide_transparent.png" alt="Danga" width="360" />
</p>

# Danga

A self-hosted manga downloader and manager in the spirit of Sonarr and Radarr.

## Features

- **Sonarr/Radarr-style Library Management:** Track manga series, monitor modes (`all`, `future`, `missing`, `none`), per-chapter monitoring, wanted list, and live download queue with SSE updates.
- **Metadata & Sources:**
  - **MangaDex API** for canonical series metadata, covers, tags, and chapter feeds (rate-limited and cached).
  - **WeebCentral** scraper (`weebcentral.com`, successor to MangaLife) using HTTP + Cheerio with automatic **Playwright (Chromium)** fallback.
  - **MangaDex@Home** direct chapter downloader.
  - Pluggable `MangaSourceProvider` interface ready for additional sources in future releases.
- **Comic Reader Packaging:** Packages chapters atomically into `.cbz` archives with `ComicInfo.xml` metadata and configurable naming templates, compatible with **Komga**, **Kavita**, **Mihon**, and **YACReader**.
- **Reader Integrations:** Optional webhooks to trigger Komga, Kavita, or generic library scans after downloads complete.
- **Dual Database Support (Drizzle ORM):**
  - **SQLite** (zero-config default)
  - **PostgreSQL** (advanced, enabled via `DATABASE_URL`)
- **Optional Auth:** Toggleable forms login + `X-Api-Key` authentication (or disabled for LAN / reverse-proxy setups).

---

## Quick Start (Docker)

Pre-built images are published to GitHub Container Registry via CI:

```bash
docker pull ghcr.io/dangaapp/danga:latest
```

### Option A: SQLite (Default / Easy)

```bash
docker compose up -d --build
```

Open `http://localhost:8080`. Data is stored in `./data/config` (database + cached covers) and `./data/library` (`.cbz` chapter archives).

### Option B: PostgreSQL (Advanced)

Edit the password in `docker-compose.postgres.yml` if desired, then run:

```bash
docker compose -f docker-compose.yml -f docker-compose.postgres.yml up -d --build
```

---

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `8080` | HTTP server port |
| `HOST` | `0.0.0.0` | HTTP bind host |
| `CONFIG_DIR` | `./data/config` (Docker: `/config`) | Database (SQLite) & cover cache directory |
| `LIBRARY_DIR` | `./data/library` (Docker: `/library`) | Root folder for packaged `.cbz` manga files |
| `DATABASE_URL` | *(unset -> SQLite)* | Set `postgresql://user:pass@host:5432/db` to use PostgreSQL |
| `AUTH_MODE` | *(configured in UI)* | Optional override: `none` or `forms` |
| `PLAYWRIGHT_HEADLESS` | `true` | Run Chromium headlessly |
| `LOG_LEVEL` | `info` | Pino log level (`debug`, `info`, `warn`, `error`) |

---

## Local Development

Toolchain versions are managed with `mise` (`mise.toml` pins Node 22):

```bash
mise install
npm install
npm run dev
```

* Backend runs on `http://localhost:8080` (`npm run dev:server`).
* Vite WebUI runs on `http://localhost:5173` (`npm run dev:web`) with `/api` proxied to `:8080`.
* Typecheck all workspaces: `npm run typecheck`
* Run unit/integration tests: `npm test`
* Production build: `npm run build`
* Install Chromium & run Playwright E2E tests (requires `npm run build` first):
  ```bash
  npx playwright install chromium
  npm run test:e2e
  ```

---

## Architecture

```text
packages/shared   # Shared TypeScript DTOs, Zod schemas, naming template engine
apps/server       # Fastify REST API + SSE, Drizzle ORM (SQLite + PG), Playwright/WeebCentral, CBZ packager
apps/web          # React + TypeScript + Vite + Tailwind CSS + TanStack Query WebUI
```

---

## License

Licensed under the GNU General Public License v3.0 — see [LICENSE](./LICENSE).
