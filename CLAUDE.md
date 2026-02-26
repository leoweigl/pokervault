# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run Commands

- **Build**: `./mvnw clean package` (or `mvnw.cmd clean package` on Windows)
- **Run**: `./mvnw spring-boot:run` — serves at http://localhost:8080
- **Run tests**: `./mvnw test`
- **Run single test**: `./mvnw test -Dtest=ClassName#methodName`
- **H2 Console**: Available at http://localhost:8080/h2-console when running (file-based DB at `./data/pokervault`, data persists between restarts)

## Architecture

Spring Boot 4 (Java 25) backend with vanilla HTML/CSS/JS frontend. No build tooling for frontend — static files served directly from `src/main/resources/static/`.

### Backend Structure

All code lives under `dev.weigl.pokervault` with feature-based packaging:

- `session/` — the only domain module currently
  - `Session` — JPA entity with computed `getProfit()`, `getResult()`, and `isWinningSession()` methods (not stored in DB)
  - `SessionRepository` — Spring Data JPA repository (includes unused `findByGameType` query method)
  - `SessionController` — REST controller at `/api/sessions` (no service layer — logic directly in controller)
  - `SessionCreateRequest` — input DTO with Jakarta validation (`@Positive`, `@NotBlank`, `@NotNull`)
  - `SessionResponse` — output DTO constructed from `Session` entity, decouples API from persistence
  - `SessionStats` — aggregated stats DTO (totalSessions, totalProfit, winRate)
  - `ChartData` — chart data DTO (date, cumulativeProfit, sessionProfit)
  - `SessionResult` — enum: WIN, LOSS, BREAKEVEN

### API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/sessions` | Create session |
| GET | `/api/sessions` | List all sessions |
| GET | `/api/sessions/stats` | Aggregated statistics |
| GET | `/api/sessions/statistics` | Chart data (cumulative/session profit by date) |

### Frontend Structure

- `index.html` / `app.js` — Dashboard: session input form, result display, stats summary, session history table
- `statistics.html` / `statistics.js` — Statistics: bankroll line chart, session win/loss bar chart, detailed stats (best/worst session, streaks, average profit), time period filter
- `style.css` — Shared styles. Dark theme with neon green accents, responsive via `clamp()` and flexbox/grid
- Charts rendered with Chart.js (loaded from CDN)

### Key Patterns

- **DTO separation**: Request DTOs handle validation, Response DTOs decouple from entity. Controller manually converts between them.
- **Profit is computed**: `Session.getProfit()` returns `cashOut - buyIn` — it's not a persisted field.
- **No service layer**: Business logic lives directly in the controller.
- **No global error handling**: No `@ControllerAdvice` or `@ExceptionHandler` — validation errors return Spring's default error response.
- **Frontend fetches from `/api/sessions`**: Uses fetch API to call REST endpoints and renders results by manipulating the DOM directly.
