# API Monitor

A web application that monitors the availability of HTTP APIs. You register the URLs you want to watch and how often they should be checked. The backend calls each one on its own schedule and records the HTTP status code, the response time and the time of the request. The dashboard shows the current state of every API and updates live, without reloading the page.

## Features

- Add, edit and delete monitored APIs (URL and check interval)
- Independent check schedule per API
- Status code, response time and timestamp of the last request for each API
- Live updates over a WebSocket: new, changed and removed APIs and fresh check results appear immediately
- Connection status bar that shows whether the live connection is up

## Tech stack

| Part | Technology |
|---|---|
| Backend | Java 25, Spring Boot (Web, Data JPA, Security, WebSocket, Validation), RestClient, Gradle |
| Database | PostgreSQL |
| Frontend | React, Vite, Tailwind CSS |
| Tooling | Docker, Docker Compose |

## Project structure

```
.
├── backend/            Spring Boot application (Gradle project)
├── frontend/           React + Vite + Tailwind application
├── docker-compose.yaml Docker Compose setup (database and backend)
├── Dockerfile          Image build for the backend
├── .env_example        Template for the environment variables
└── README.md
```

## Prerequisites

- [Docker](https://www.docker.com/) with Docker Compose
- [Node.js](https://nodejs.org/) (current LTS) and npm, for the frontend
- JDK 25, only if you want to run the backend outside Docker

## Configuration

All configuration lives in a single `.env` file in the repository root. It is read by Docker Compose and by the frontend.

1. Copy the template:

```bash
cp .env_example .env
```

2. Adjust the values if needed:

```env
DATABASE_USERNAME=testuser
DATABASE_PASSWORD=password
DATABASE_NAME=dbname
 
BACKEND_PORT=8080
VITE_SERVER_URL=http://localhost:8080
VITE_SOCKET_URL=ws://localhost:8080
VITE_CLIENT_URL=http://localhost:5173
```

| Variable | Description |
|---|---|
| `DATABASE_USERNAME` | PostgreSQL user |
| `DATABASE_PASSWORD` | Password of that user |
| `DATABASE_NAME` | Name of the database |
| `BACKEND_PORT` | Port the backend listens on |
| `VITE_SERVER_URL` | HTTP address of the backend, used by the frontend for REST requests |
| `VITE_SOCKET_URL` | WebSocket address of the backend, used by the frontend for live updates |
| `VITE_CLIENT_URL` | Address of the frontend dev server |

Only variables starting with `VITE_` are visible in the browser. Never put secrets in them.

The values in `.env_example` are for local development. Choose a real password for anything else. Do not commit your `.env` file.

If you change `DATABASE_USERNAME`, `DATABASE_PASSWORD` or `DATABASE_NAME` after the database was first started, PostgreSQL keeps the old values in its data volume. Reset it with `docker compose down -v`. This deletes the stored data.

## Running the project

### 1. Start the database and the backend

From the repository root:

```bash
docker compose up --build
```

To stop everything: `docker compose down`

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

## Running the backend locally (for development and debugging)

If you want to run and debug the backend from your IDE instead of Docker, start only the database:

```bash
docker compose up db
```

Then start the Spring Boot application from IntelliJ or with Gradle:

```bash
cd backend
./gradlew bootRun
```

The application needs the variables from `.env` (`DATABASE_USERNAME`, `DATABASE_PASSWORD`, `DATABASE_NAME`) and must connect to the database on `localhost:5432`, not to the Docker hostname `db`. In IntelliJ you can load the `.env` file in the run configuration under *Modify options → Environment variables*.

## Using the application

- **Add an API:** click the plus icon, enter the URL (http or https) and the interval in seconds, and save.
- **Edit an API:** click the pencil icon on its card, change the URL or the interval, and confirm with the check mark. Escape or the X cancels.
- **Delete an API:** click the trash icon and confirm.
- **Read a card:** the colored border and dot show the status class of the last response (green for 2xx, amber for 4xx, red for 5xx, gray for no response). The card also shows the URL, the status code, the response time, the check interval and when the last request happened.
 