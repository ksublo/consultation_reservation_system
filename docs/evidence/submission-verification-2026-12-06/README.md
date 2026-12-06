# Submission verification — 6 December 2026

## Version and scope

Application/test source baseline: `36f618694b727c01bdbb4c77317f6413eb49a575`
on `fix/pre-submission-review`. Backend production and test files are unchanged.
Documentation corrections, including bilingual frontend documentation, and
the evidence files in this directory are additional working-tree changes
listed in `SUBMISSION.md`. No final commit is invented. `source-sha256.txt`
identifies the included backend/frontend tracked source files after the edits.

This is a new automated verification run, not reconstructed C12 participant
evidence. It does not identify the build used in the original human session.
The original session SQL output remains unavailable.

## Backend execution

- Linux, OpenJDK 21.0.12; Maven wrapper and project POM from the baseline.
- PostgreSQL 17.11, separate Compose project `consultify-submission-check`,
  port 55439, database `consultation_reservation`; Flyway through V16.
- The normal application database was not used for tests.
- Clean build completed at `2026-12-06T14:55:44+01:00`.
- **57 tests, 0 failures, 0 errors, 0 skipped; BUILD SUCCESS.**
- The `consultation_reservation_backend.*.txt` files are copied directly from
  this run's Maven Surefire reports, not manually recreated results.

Commands from the repository root:

```bash
POSTGRES_PORT=55439 docker compose --env-file .env.example -p consultify-submission-check up -d --wait database
JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64 TEST_POSTGRES_PORT=55439 TEST_POSTGRES_USER=consultation_reservation TEST_POSTGRES_PASSWORD=change-me bash backend/mvnw -f backend/pom.xml --batch-mode --no-transfer-progress -l /tmp/consultify-backend-verification.log clean test
```

The initial sandboxed attempt failed because Mockito/Byte Buddy could not
self-attach its Java agent (`Could not self-attach to current VM using external
process`). It was not counted as a pass. A clean rerun outside that sandbox
against the same isolated database produced the passing reports included here.
The clean build also avoids reusing earlier compiled classes.

## Frontend execution

Linux, Node 22.23.2, npm 10.9.8; existing installed dependencies. From
`frontend/`, run `npm test`, `npm run typecheck`, `npm run build`, then
`npm run lint`. Actual console output is in `frontend-checks.txt`.
This was not a new dependency installation or a clean-checkout review.
Final result: **20/20 tests passed**, typecheck and production build passed,
lint reported 0 errors and 1 existing Fast Refresh warning in
`HistoryPeriodFilter.tsx:34`. Prettier passed for all eight changed documentation
JSON files. The final run began at 14:59:55 local time on 6 December 2026.
The first frontend run passed 19/20: the documentation renderer test expected
the release-decision label that the copy edit had shortened. The label was
restored while retaining the corrected baseline and limitations; no test was
removed or weakened. `frontend-initial.txt` preserves that failed attempt;
`frontend-checks.txt` records the subsequent verification.

## C12 recovery query

`../C12_readback.sql` was syntax-checked against the isolated PostgreSQL V16
test database; it executed successfully and returned no matching rows, as
expected because the historical participant reservation is not test seed data.
A separate read-only lookup in this workstation's normal application database
also returned 0 rows for `be754318-0d17-465b-8054-1e378ad69419`.
Neither check establishes the historical session's result or disproves a
session in another environment. Obtain the original database's anonymized
output and session build identity to close those evidence gaps.

## Limits

No new human validation, deployment smoke run, dependency audit or independent
peer review was performed. Historical evidence remains separately identified.
The temporary test database is stopped after verification; its isolated volume
is retained. C06 was not changed.
