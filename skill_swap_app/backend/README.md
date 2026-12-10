# SkillSwap Spring Boot API

## Run locally

Requirements: Java 17 or newer. The Maven Wrapper downloads Maven automatically the first time it runs.

On Windows, if the wrapper reports that `JAVA_HOME` is missing, point it to your JDK folder before starting, for example:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21'
```

From this directory on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

On macOS/Linux:

```bash
./mvnw spring-boot:run
```

The API listens on `http://localhost:8080`. The React app's Vite proxy forwards `/api` requests to it. Start the frontend separately from the repository root with `npm run dev`.

The default database is a persistent H2 file at `backend/data/skillswap`. The development H2 console is at `http://localhost:8080/h2-console` with JDBC URL `jdbc:h2:file:./data/skillswap`, user `sa`, and an empty password.

## MySQL configuration

Create a database named `skillswap`, then set these environment variables before starting Spring Boot:

```powershell
$env:SPRING_DATASOURCE_URL = 'jdbc:mysql://localhost:3306/skillswap'
$env:SPRING_DATASOURCE_USERNAME = 'your-db-user'
$env:SPRING_DATASOURCE_PASSWORD = 'your-db-password'
$env:JWT_SECRET = '<base64-encoded random secret of at least 32 bytes>'
$env:FRONTEND_ORIGIN = 'http://localhost:5173'
.\mvnw.cmd spring-boot:run
```

For example, generate a JWT secret with `openssl rand -base64 32`. Never use the development secret in a deployed environment. Production deployments should disable the H2 console and replace Hibernate `ddl-auto=update` with database migrations.

## API

All routes are under `/api`.

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Register and return `{ token, user }` |
| POST | `/auth/login` | Public | Authenticate and return `{ token, user }` |
| GET | `/auth/me` | Bearer token | Restore the current user session |
| GET | `/posts?channel=general` | Public | List community posts |
| POST | `/posts` | Bearer token | Create a post |
| PATCH | `/posts/{id}` | Post author | Edit a post |
| POST | `/posts/{id}/vote` | Bearer token | Toggle the current user's vote |
| GET | `/issues` | Public | List help requests |
| POST | `/issues` | Bearer token | Create a help request |
| PATCH | `/issues/{id}` | Issue author | Update issue status/priority |
| GET | `/problems` | Public | List bounties |
| POST | `/problems` | Bearer token | Create a bounty |
| POST | `/problems/{id}/accept` | Bearer token | Start solving an open bounty |
| PATCH | `/problems/{id}` | Problem author | Mark a bounty solved |

Protected requests use `Authorization: Bearer <token>`. Request validation errors and API errors return a JSON body containing a `message`.

## Current integration scope

Registration/login and the community, issue, and problem-bounty pages use the Spring API. The other screens (dashboard analytics, skills, schedules, profile details, and leaderboard) still use the frontend's mock data and do not yet have API endpoints.
