# PokerVault

![Java](https://img.shields.io/badge/Java-21-ED8B00?style=flat&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4-6DB33F?style=flat&logo=springboot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat&logo=docker&logoColor=white)
![License](https://img.shields.io/github/license/leoweigl/pokervault)

A web app for tracking poker sessions and studying preflop ranges.
Built with a Spring Boot REST backend and a framework-free JavaScript
frontend, deployed with Docker Compose on a self-hosted server.

![Statistics dashboard](docs/screenshots/statistics.png)

## Features

- **Session tracking** — log buy-ins, cash-outs and notes; sortable history
  with inline editing and delete
- **Statistics dashboard** — bankroll chart (Chart.js), win rate,
  best/worst session and streaks, filterable by time period
- **Range builder** — interactive 13×13 preflop hand matrix per position
  (UTG → BB) with raise/call/fold states, live combo-count percentages,
  saved and loaded per position via the REST API

| Sessions | Range builder |
|----------|---------------|
| ![Sessions](docs/screenshots/sessions.png) | ![Range builder](docs/screenshots/ranges.png) |

## Tech stack

- **Backend:** Java 21, Spring Boot 4, Spring Data JPA, REST API
- **Database:** PostgreSQL (production), H2 (local development)
- **Frontend:** Vanilla JavaScript, HTML, CSS (BEM, custom properties,
  responsive layout), Chart.js
- **Deployment:** Docker, Docker Compose

## Architecture

The backend is organized by feature: `session` (tracking and statistics)
and `ranges` (range builder), each with its own entity, repository and
REST controller. Aggregates such as total profit, win rate and the running
bankroll are computed in the backend and delivered as ready-to-chart data. The
static frontend is served by Spring Boot itself and talks to the backend
exclusively through the JSON API.

### API overview

| Method   | Endpoint                   | Description                         |
|----------|----------------------------|-------------------------------------|
| `GET`    | `/api/sessions`            | List all sessions                   |
| `POST`   | `/api/sessions`            | Create a session                    |
| `PUT`    | `/api/sessions/{id}`       | Update a session                    |
| `DELETE` | `/api/sessions/{id}`       | Delete a session                    |
| `GET`    | `/api/sessions/stats`      | Total sessions, profit and win rate |
| `GET`    | `/api/sessions/statistics` | Running bankroll per session        |
| `GET`    | `/api/ranges/{position}`   | Load the range for a position       |
| `POST`   | `/api/ranges`              | Save a range                        |
| `GET`    | `/api/version`             | App version (shown in the footer)   |

## Getting started

### Prerequisites

- Java 21+
- Maven (or the included wrapper `mvnw` / `mvnw.cmd`)
- Docker and Docker Compose (for the production setup)

### Run locally (H2 database)

```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

On Windows use `mvnw.cmd` instead of `./mvnw`.

The app runs at `http://localhost:8080`. The H2 console is available at
`/h2-console`; data is stored in `./data/`.

### Run with Docker Compose (PostgreSQL)

1. Create a `.env` file from the template and set a database password:

   ```bash
   cp .env.example .env
   ```

2. Build the application JAR:

   ```bash
   ./mvnw clean package
   ```

3. Start the database and the backend:

   ```bash
   docker compose up -d --build
   ```

The app is then available at `http://localhost:8080`.

## License

[MIT](LICENSE)
