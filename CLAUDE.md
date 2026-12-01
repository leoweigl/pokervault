# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PokerVault — a poker session tracking and study tool.

## Tech Stack

- **Backend**: Java 21 (`java.version` in pom.xml), Spring Boot 4.0.2, Spring Data JPA, Hibernate 7
- **Boilerplate**: Lombok — generates accessors and injection constructors
- **Database**: PostgreSQL (prod), H2 file-based (dev profile)
- **Frontend**: Vanilla JS, HTML, CSS — static files served by Spring Boot
- **Build**: Maven
- **Deployment**: Docker + Docker Compose (PostgreSQL 16 + backend) on a self-hosted server
- **Package**: `dev.weigl.pokervault`

## Build & Run Commands

- Developed on Windows (`mvnw.cmd`) and macOS (`./mvnw`)
- **Build**: `mvnw.cmd clean package`
- **Run (dev)**: `mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev` — serves at http://localhost:8080
- **Run tests**: `mvnw.cmd test`
- **Run single test**: `mvnw.cmd test -Dtest=ClassName#methodName`
- **H2 Console**: Available at http://localhost:8080/h2-console when running dev profile (file-based DB at `./data/pokervault`, data persists between restarts)
- **Lombok annotation processor**: registered in `maven-compiler-plugin` / `<annotationProcessorPaths>` in `pom.xml`. Required, not optional — since JDK 23 javac no longer discovers processors from the classpath, and without that entry every Lombok-generated accessor fails to compile with "symbol not found". IDEs additionally need annotation processing enabled.

## Profiles

- **dev**: H2 file-based DB configured in `application-dev.properties`, `ddl-auto=update`
- **prod** (default, no profile): PostgreSQL via Spring's standard env vars `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `SPRING_JPA_HIBERNATE_DDL_AUTO=update` — all set in `docker-compose.yml`; the DB password comes from `.env` (template: `.env.example`, never commit `.env`)
- **Docker**: the `Dockerfile` copies `target/*.jar`, so run `mvnw.cmd clean package` before `docker compose up -d --build`

## Architecture

Spring Boot backend with vanilla HTML/CSS/JS frontend. No build tooling for frontend — static files served directly from `src/main/resources/static/`.

### Backend Structure

All code lives under `dev.weigl.pokervault` with feature-based packaging:

- `session/` — session tracking module
  - `Session` — JPA entity with computed `getProfit()`, `getResult()`, and `isWinningSession()` methods (not stored in DB)
  - `SessionRepository` — Spring Data JPA repository
  - `SessionController` — REST controller at `/api/sessions` (no service layer — logic directly in controller)
  - `SessionCreateRequest` — input DTO with Jakarta validation (`@Positive`, `@NotBlank`, `@NotNull`)
  - `SessionResponse` — output DTO constructed from `Session` entity, decouples API from persistence
  - `SessionStats` — aggregated stats DTO (totalSessions, totalProfit, winRate)
  - `ChartData` — chart data DTO (date, cumulativeProfit, sessionProfit)
  - `SessionResult` — enum: WIN, LOSS, BREAKEVEN

- `ranges/` — preflop range study module
  - `Range` — JPA entity storing a preflop hand range per position as a JSON string in a TEXT column
  - `RangeRepository` — Spring Data JPA repository
  - `RangeController` — REST controller at `/api/ranges`
  - Positions: UTG, UTG1, UTG2, LJ, HJ, CO, BTN, SB, BB

### API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/sessions` | Create session |
| GET | `/api/sessions` | List all sessions |
| PUT | `/api/sessions/{id}` | Update session |
| DELETE | `/api/sessions/{id}` | Delete session |
| GET | `/api/sessions/stats` | Aggregated statistics |
| GET | `/api/sessions/statistics` | Chart data (cumulative/session profit by date) |
| POST | `/api/ranges` | Upsert range by position |
| GET | `/api/ranges/{position}` | Get range for a position |
| GET | `/api/version` | App version from build info (`VersionController`) |

### Frontend Structure

- `index.html` / `app.js` — Dashboard: session input form, result display, stats summary, session history table
- `statistics.html` / `statistics.js` — Statistics: bankroll line chart, session win/loss bar chart, detailed stats (best/worst session, streaks, average profit), time period filter
- `ranges.html` / `ranges.js` — Range Builder: interactive 13×13 hand matrix, click to cycle raise/call/fold states per hand, save/load per position
- `footer.js` — Shared footer, fetches `/api/version` and shows it in `.app-version`
- `style.css` — Shared styles. Dark theme with neon green accents, responsive via `clamp()` and flexbox/grid
- Charts rendered with Chart.js (loaded from CDN)

### Key Patterns

- **DTO separation**: Request DTOs handle validation, Response DTOs decouple from entity. Controller manually converts between them.
- **Profit is computed**: `Session.getProfit()` returns `cashOut - buyIn` — not a persisted field.
- **No service layer**: Business logic lives directly in the controller.
- **No global error handling**: No `@ControllerAdvice` or `@ExceptionHandler` — validation errors return Spring's default error response.
- **Range stored as JSON string**: The 13×13 grid state is serialized to a JSON string and stored in a TEXT column.
- **Frontend fetches from `/api/*`**: Uses fetch API to call REST endpoints and renders results by manipulating the DOM directly.
- **Lombok for accessors**: Getters, setters and injection constructors come from Lombok annotations, not hand-written code. Entities use field-level `@Setter` so `id` stays Hibernate-managed, and avoid `@Data` / `@EqualsAndHashCode` (they break on lazy proxies and generated ids). Methods carrying logic stay hand-written — `Session`'s validating constructor, the `UNKNOWN` fallback in `SessionCreateRequest.setGameType()`, and the computed `getProfit()` / `getResult()`; Lombok skips any member that already exists.

## Documentation

- `README.md` — public project description (portfolio). Keep features, API table and setup steps in sync when changing endpoints or setup.
- `docs/screenshots/` — `statistics.png`, `sessions.png`, `ranges.png`, referenced by the README. Retake when the UI changes noticeably.

## Releases

SemVer, with `<version>` in `pom.xml` as the single source of truth — it is served at `/api/version` and shown in the footer.

- Between releases the pom carries the next patch as `-SNAPSHOT` (e.g. `1.0.2-SNAPSHOT`), so a dev build never reports a release number in the footer. The number is only a placeholder; the real one (patch / minor / major) is decided when releasing.
- Update `README.md` and the screenshots *before* tagging, so `git checkout vX.Y.Z` yields docs that match the code.

Steps:

1. Drop `-SNAPSHOT` in `pom.xml`, commit as `chore: set version to X.Y.Z`
2. `mvnw.cmd clean package` — full build with tests on the release commit
3. Annotated tag whose message is a real release note, not just the version:
   `git tag -a vX.Y.Z -m "vX.Y.Z" -m "<what changed>"`
4. Raise the pom to the next `-SNAPSHOT`, commit as `chore: bump version to X.Y.<Z+1>-SNAPSHOT`
5. `git push origin main --follow-tags` — a plain `git push` leaves the tag behind
6. `gh release create vX.Y.Z --notes-from-tag --verify-tag`

Notes on step 6: it needs the GitHub CLI (`winget install GitHub.cli`, then `gh auth login`) — without it, publish the release through the GitHub web UI instead. Run it from the project directory — `--notes-from-tag` cannot be combined with `--repo`. `--verify-tag` stops gh from silently creating a missing tag on the default branch head. When backfilling an older release, add `--latest=false` so the newest release keeps the "Latest" badge.

Releases carry no assets: the jar needs PostgreSQL and env vars, and Docker Compose is the deployment path.

## Working Style

- This is a learning and portfolio project. Prefer explanations and guidance over ready-made solutions: explain the approach, point to the relevant files and concepts, and let the developer write the code — unless they explicitly ask for a direct implementation.
- Communicate in German; code, comments, commit messages and docs stay in English.
- Commit messages: short imperative English with a conventional prefix — `feat:` / `fix:` / `refactor:` / `docs:` / `chore:`.
- Do not add co-author or tool-attribution trailers to commits.

## Known issues / ideas

- `docker-compose.yml` publishes Postgres on `5432:5432`; the backend only needs the internal network (`db:5432`).
- `body::before` draws a `position: fixed` frame around the viewport; full-page screenshots cut it mid-page, so take screenshots at viewport size.
- Tests: only the default context-load test exists so far.
