<p align="center">
  <img src="./apps/web/src/assets/wide_transparent.png" alt="Danga" width="360" />
</p>

<p align="center">
  <strong>Self-hosted manga downloader and library manager — Sonarr/Radarr for Manga.</strong>
</p>

<p align="center">
  <a href="https://github.com/DangaApp/Danga/actions/workflows/ci.yml">
    <img src="https://github.com/DangaApp/Danga/actions/workflows/ci.yml/badge.svg" alt="CI & Publish Docker" />
  </a>
  <a href="https://github.com/DangaApp/Danga/pkgs/container/danga">
    <img src="https://img.shields.io/badge/ghcr.io-dangaapp%2Fdanga-blue?logo=docker" alt="GHCR Container Image" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/license-GPL--3.0-green" alt="GPL-3.0 License" />
  </a>
</p>

---

## Features

- **Sonarr/Radarr-Style Library Management:** Track manga series, configure monitor modes (`all`, `future`, `missing`, `none`), toggle individual chapters, inspect the Wanted queue, and monitor live download progress over Server-Sent Events (SSE).
- **Metadata & Pluggable Sources:**
  - **MangaDex API** for canonical series metadata, covers, tags, and chapter feeds (rate-limited and cached).
  - **WeebCentral** (`weebcentral.com`) scraper using HTTP + Cheerio with automatic **Playwright (Chromium)** fallback for JS-rendered or protected pages.
  - **MangaDex@Home** direct chapter downloader.
  - Pluggable `MangaSourceProvider` interface designed for adding more providers (and future download clients) cleanly.
- **Reader-Ready Packaging:** Packages downloaded chapters atomically into `.cbz` archives with embedded `ComicInfo.xml` metadata, `cover.jpg`, and customizable naming templates — ready for **Komga**, **Kavita**, **Mihon**, and **YACReader**.
- **Reader Integrations:** Optional webhooks to trigger Komga, Kavita, or generic library scans when downloads finish.
- **Dual Database Support (Drizzle ORM):**
  - **SQLite** (zero-config default, WAL mode)
  - **PostgreSQL** (advanced, enabled via `DATABASE_URL`)
- **Optional Authentication:** Toggleable forms login + `X-Api-Key` authentication (or disabled for trusted LAN / reverse-proxy setups).

---

## Tech Stack

- **Backend:** TypeScript, Node.js 22, Fastify, Drizzle ORM (`better-sqlite3` / `node-postgres`), Playwright, Cheerio, Archiver
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query
- **Packaging:** Multi-stage Docker image (`node:22-bookworm-slim` + Playwright Chromium)

---

## Quick Start (Docker)

Pre-built images are published to GitHub Container Registry:

```bash
docker pull ghcr.io/dangaapp/danga:latest
```

### Option A: SQLite (Easy / Default)

Save the following as `docker-compose.yml` and run `docker compose up -d`:

```yaml
services:
  danga:
    image: ghcr.io/dangaapp/danga:latest
    container_name: danga
    restart: unless-stopped
    ports:
      - "8080:8080"
    environment:
      PORT: "8080"
      CONFIG_DIR: /config
      LIBRARY_DIR: /library
      LOG_LEVEL: info
      PLAYWRIGHT_HEADLESS: "true"
    volumes:
      - ./data/config:/config
      - ./data/library:/library
```

Open `http://localhost:8080`.

### Option B: PostgreSQL (Advanced)

Save the following as `docker-compose.yml`, change the database password, and run `docker compose up -d`:

```yaml
services:
  postgres:
    image: postgres:17-alpine
    container_name: danga-postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: danga
      POSTGRES_PASSWORD: change_me_in_production
      POSTGRES_DB: danga
    volumes:
      - ./data/postgres:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U danga -d danga"]
      interval: 5s
      timeout: 5s
      retries: 10

  danga:
    image: ghcr.io/dangaapp/danga:latest
    container_name: danga
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    ports:
      - "8080:8080"
    environment:
      PORT: "8080"
      CONFIG_DIR: /config
      LIBRARY_DIR: /library
      DATABASE_URL: postgresql://danga:change_me_in_production@postgres:5432/danga
      LOG_LEVEL: info
      PLAYWRIGHT_HEADLESS: "true"
    volumes:
      - ./data/config:/config
      - ./data/library:/library
```

### Building from Source

```bash
# SQLite
docker compose up -d --build

# PostgreSQL
docker compose -f docker-compose.yml -f docker-compose.postgres.yml up -d --build
```

---

## Library Layout & Reader Integration

By default, Danga organizes your `/library` volume cleanly for Komga and Kavita:

```text
/library/
└── Chainsaw Man/
    ├── cover.jpg
    ├── Chainsaw Man - Ch.001 - Dog & Chainsaw.cbz
    │   ├── 0001.jpg
    │   ├── ...
    │   └── ComicInfo.xml
    └── Chainsaw Man - Ch.002 - The Place Where Pochita Is.cbz
```

Folder and filename templates are customizable under **Settings → Media & Naming** with live preview, and **Settings → Connections** lets you configure automatic Komga, Kavita, or generic webhooks after chapter downloads complete.

---

## Authentication & Security

Authentication defaults to **`none`** for convenience on a local network or behind a reverse proxy (Authelia, Authentik, Traefik ForwardAuth, etc.).

Before exposing Danga over the internet, enable authentication either in **Settings → General & Auth** (select **Forms Login + API Key**) or by setting `AUTH_MODE=forms` in your environment. API clients can authenticate with the `X-Api-Key` header (or `?apikey=`) using the key shown in **Settings → General & Auth**.

---

## Configuration

### Volumes

| Container Path | Purpose |
| --- | --- |
| `/config` | SQLite database (`danga.db`) and cached series covers |
| `/library` | Output root folder for organized series directories and `.cbz` archives |

### Environment Variables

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

Toolchain versions are managed with [`mise`](https://mise.jdx.dev/) ([`mise.toml`](./mise.toml) pins Node 22):

```bash
mise install
npm install
npm run dev
```

* **Backend API:** `http://localhost:8080` (`npm run dev:server`)
* **WebUI (Vite):** `http://localhost:5173` (`npm run dev:web`, proxies `/api` to `:8080`)
* **Typecheck all workspaces:** `npm run typecheck`
* **Unit & API integration tests (Vitest):** `npm test`
* **Production build:** `npm run build`
* **Playwright E2E tests** (requires `npm run build` first):
  ```bash
  npx playwright install chromium
  npm run test:e2e
  ```

---

## Architecture

```text
packages/shared   # Shared TypeScript DTOs, Zod schemas, naming template engine
apps/server       # Fastify REST API + SSE, Drizzle ORM (SQLite + PG), Playwright/WeebCentral, CBZ packager
apps/web          # React 19 + TypeScript + Vite + Tailwind CSS + TanStack Query WebUI
e2e/              # Deterministic Playwright E2E test server and specs
```

---

## Roadmap & Contributing

Danga is in active early development (v1):
- Additional metadata & download source providers
- Torrent / Usenet download client support

Contributions, bug reports, and pull requests are welcome. Please run `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e` before opening a PR.

---

## Disclaimer

Danga does not host or distribute any copyrighted content. It is a personal library automation tool that interfaces with user-configured third-party metadata APIs and sources. Users are responsible for ensuring their usage complies with applicable laws and the terms of service of any configured providers.

## License

Licensed under the GNU General Public License v3.0 — see [LICENSE](./LICENSE).
