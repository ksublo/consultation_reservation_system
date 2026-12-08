# Docker setup

Start Docker Desktop first, then run this command from the repository root:

```powershell
docker compose up --build
```

This starts PostgreSQL, the Spring Boot API and the React frontend.

| Service | Address |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| PostgreSQL | localhost:5432 |

The database is persisted in the `postgres-data` Docker volume. Stop the stack
with `docker compose down`. To remove the database as well, run
`docker compose down -v`.

## Configuration

The default local credentials are suitable only for development. To override
them, copy `.env.example` to `.env` in the repository root and change the
values before running Compose. The `.env` file is ignored by Git.

The frontend sends relative `/api/...` requests to the Nginx container, which
proxies them to the backend service inside the Compose network.

## Backend verification

Use Java 21 and Docker Compose. Run the following from the repository root in
Bash. Port 55439 must be free. This creates a separate test database and volume;
the normal application database is not used. Maven downloads dependencies on
the first run. If Java 21 is not the default, set `JAVA_HOME` to its installation.

```bash
POSTGRES_PORT=55439 docker compose --env-file .env.example -p consultify-submission-check up -d --wait database
TEST_POSTGRES_PORT=55439 TEST_POSTGRES_USER=consultation_reservation TEST_POSTGRES_PASSWORD=change-me bash backend/mvnw -f backend/pom.xml --batch-mode --no-transfer-progress test
```

In PowerShell, set `$env:POSTGRES_PORT = '55439'` before the Compose command,
then set `$env:TEST_POSTGRES_PORT = '55439'`,
`$env:TEST_POSTGRES_USER = 'consultation_reservation'` and
`$env:TEST_POSTGRES_PASSWORD = 'change-me'`; use
`backend\mvnw.cmd -f backend/pom.xml --batch-mode --no-transfer-progress test`.

The test database name is `consultation_reservation` (`TestDatabase.java`).
Flyway creates its schema and seed data. Persistence tests create isolated
schemas; the application-context test also initializes the test database's
public schema. Do not point these tests at a production or participant database.
Results are written to `backend/target/surefire-reports/`.

Stop the isolated database after testing (its volume is retained):

```bash
docker compose --env-file .env.example -p consultify-submission-check down
```
