# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PokerVault — a poker session tracking and study tool.

## Tech Stack

- **Backend**: Java 25, Spring Boot 4.0.2, Spring Data JPA, Hibernate 7
- **Database**: PostgreSQL (prod), H2 file-based (dev profile, `AUTO_SERVER=TRUE`)
- **Frontend**: Vanilla JS, HTML, CSS — static files served by Spring Boot
- **Build**: Maven
- **Package**: `dev.weigl.pokervault`

## Build & Run Commands

- **Build**: `mvnw.cmd clean package`
- **Run (dev)**: `mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev` — serves at http://localhost:8080
- **Run tests**: `mvnw.cmd test`
- **Run single test**: `mvnw.cmd test -Dtest=ClassName#methodName`
- **H2 Console**: Available at http://localhost:8080/h2-console when running dev profile (file-based DB at `./data/pokervault`, data persists between restarts)

## Profiles

- **dev**: H2 file-based DB configured in `application-dev.properties`, `ddl-auto=update`
- **prod**: PostgreSQL, configured via environment variables (`DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`), `ddl-auto=validate`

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

### Frontend Structure

- `index.html` / `app.js` — Dashboard: session input form, result display, stats summary, session history table
- `statistics.html` / `statistics.js` — Statistics: bankroll line chart, session win/loss bar chart, detailed stats (best/worst session, streaks, average profit), time period filter
- `ranges.html` / `ranges.js` — Range Builder: interactive 13×13 hand matrix, click to cycle raise/call/fold states per hand, save/load per position
- `style.css` — Shared styles. Dark theme with neon green accents, responsive via `clamp()` and flexbox/grid
- Charts rendered with Chart.js (loaded from CDN)

### Key Patterns

- **DTO separation**: Request DTOs handle validation, Response DTOs decouple from entity. Controller manually converts between them.
- **Profit is computed**: `Session.getProfit()` returns `cashOut - buyIn` — not a persisted field.
- **No service layer**: Business logic lives directly in the controller.
- **No global error handling**: No `@ControllerAdvice` or `@ExceptionHandler` — validation errors return Spring's default error response.
- **Range stored as JSON string**: The 13×13 grid state is serialized to a JSON string and stored in a TEXT column.
- **Frontend fetches from `/api/*`**: Uses fetch API to call REST endpoints and renders results by manipulating the DOM directly.
