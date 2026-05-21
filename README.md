# PokerVault

A poker session tracking and study tool.

## Features

- **Session Tracking** — log buy-ins, cash-outs, and notes for every session
- **Statistics Dashboard** — bankroll chart, win rate, best/worst session, streaks
- **Range Builder** — interactive 13×13 preflop hand matrix per position (UTG → BB), with raise/call/fold states, save/load per position

## Tech Stack

- Java 25, Spring Boot 4, Spring Data JPA
- PostgreSQL (production), H2 (development)
- Vanilla JS/HTML/CSS frontend, Chart.js

## Getting Started

### Prerequisites

- Java 25+
- Maven (or use the included `mvnw.cmd` wrapper)

### Run locally

```bash
mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev
```

App runs at `http://localhost:8080`. H2 console available at `/h2-console`.

### Production

Set the following environment variables before running:

| Variable            | Description                    |
|---------------------|--------------------------------|
| `DATABASE_URL`      | JDBC URL for the PostgreSQL DB |
| `DATABASE_USERNAME` | Database username               |
| `DATABASE_PASSWORD` | Database password               |

Then run without the dev profile:

```bash
mvnw.cmd spring-boot:run
```
