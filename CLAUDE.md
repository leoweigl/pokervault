# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run Commands

- **Build**: `./mvnw clean package` (or `mvnw.cmd clean package` on Windows)
- **Run**: `./mvnw spring-boot:run` — serves at http://localhost:8080
- **Run tests**: `./mvnw test`
- **Run single test**: `./mvnw test -Dtest=ClassName#methodName`
- **H2 Console**: Available at http://localhost:8080/h2-console when running (in-memory DB, data resets on restart)

## Architecture

Spring Boot 4 (Java 25) backend with vanilla HTML/CSS/JS frontend. No build tooling for frontend — static files served directly from `src/main/resources/static/`.

### Backend Structure

All code lives under `dev.weigl.pokervault` with feature-based packaging:

- `session/` — the only domain module currently
  - `Session` — JPA entity with computed `getProfit()`, `getResult()`, and `isWinningSession()` methods (not stored in DB)
  - `SessionRepository` — Spring Data JPA repository (includes unused `findByGameType` query method)
  - `SessionController` — REST controller at `/api/sessions`
  - `SessionCreateRequest` — input DTO with Jakarta validation (`@Positive`, `@NotBlank`, `@NotNull`)
  - `SessionResponse` — output DTO constructed from `Session` entity, decouples API from persistence
  - `SessionStats` — aggregated stats DTO (totalSessions, totalProfit, winRate)
  - `SessionResult` — enum: WIN, LOSS, BREAKEVEN

### API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/sessions` | Create session |
| GET | `/api/sessions` | List all sessions |
| GET | `/api/sessions/stats` | Aggregated statistics |

### Key Patterns

- **DTO separation**: Request DTOs handle validation, Response DTOs decouple from entity. Controller manually converts between them.
- **Profit is computed**: `Session.getProfit()` returns `cashOut - buyIn` — it's not a persisted field.
- **No global error handling**: No `@ControllerAdvice` or `@ExceptionHandler` — validation errors return Spring's default error response.
- **Frontend fetches from `/api/sessions`**: `app.js` uses fetch API to call the REST endpoints and renders results by manipulating the DOM directly.
