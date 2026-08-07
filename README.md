# StudyPath

StudyPath is the foundation for an adaptive learning platform for university
students. Phase 2 provides JWT-based student authentication alongside the
responsive Next.js application and local data infrastructure.

This phase intentionally does not include courses, quizzes, AI, mastery scoring,
or study-plan functionality.

## Architecture

StudyPath is a modular monolith. The Spring Boot application contains package
boundaries for future modules while remaining one deployable backend. The
Next.js frontend and all three datastores run as separate services with Docker
Compose.

```text
studypath/
  frontend/          Next.js application
  backend/           Spring Boot modular monolith
  docker-compose.yml Local application and data services
```

## Technology Stack

- Frontend: Next.js 16, React 19, TypeScript, App Router, ESLint
- Backend: Java 21, Spring Boot 3.5, Spring Security, JWT, Maven
- Data: MySQL 8.4, MongoDB 8, Valkey 8
- Infrastructure: Docker and Docker Compose

## Prerequisites

- Docker Desktop with Docker Compose
- Optional for local development: Java 21+, Maven 3.9+, and Node.js 22+

## Start With Docker Compose

Create a local environment file and replace both password placeholders and the
JWT secret. The JWT secret must be a random value at least 32 characters long.

```bash
cp .env.example .env
docker compose up --build
```

Stop the services with:

```bash
docker compose down
```

Database data remains in named Docker volumes. To remove it intentionally, use
`docker compose down --volumes`.

## Local Development

Run the backend:

```bash
cd backend
export MYSQL_PASSWORD=your_local_password
export JWT_SECRET=your_random_secret_at_least_32_characters_long
mvn spring-boot:run
```

Run the frontend in another terminal:

```bash
cd frontend
npm install
npm run dev
```

For local development outside Docker, override the datastore variables to use
`localhost`, or run only the database services with Docker Compose.

## URLs

- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- Health endpoint: http://localhost:8080/api/health
- Register: http://localhost:3000/register
- Login: http://localhost:3000/login
- Dashboard: http://localhost:3000/dashboard

## Authentication API

- `POST /api/auth/register` creates a student account and returns a JWT.
- `POST /api/auth/login` verifies credentials and returns a JWT.
- `GET /api/auth/me` returns the authenticated user and requires a Bearer token.

Passwords are stored as BCrypt hashes. The frontend stores the MVP token in
browser local storage and includes it automatically on authenticated API calls.

The landing page checks the health endpoint through `NEXT_PUBLIC_API_URL` and
shows the current backend connectivity state.