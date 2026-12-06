# C09 — Release candidate record

## Submission verification — 6 December 2026

Source baseline: `fix/pre-submission-review@36f618694b727c01bdbb4c77317f6413eb49a575`,
plus the documentation/evidence changes listed in `SUBMISSION.md`. Application
implementation and test sources are unchanged. The application fixes are
already committed; references below to an uncommitted working tree describe
the historical 5 December run only.

A fresh Java 21.0.12 clean backend run passed **57 tests, 0 failures, 0 errors,
0 skipped** on 6 December, using the separate `consultify-submission-check`
PostgreSQL database on port 55439 and Flyway V16. The sandboxed attempt failed
to initialize Mockito's instrumentation; the same suite outside that restriction
passed. Commands and per-suite results are preserved in
`docs/evidence/submission-verification-2026-12-06/`.

After the documentation corrections, the frontend rerun passed **20/20 tests**,
TypeScript checking, production build and formatting of all changed JSON
documents. Lint returned **0 errors and 1 existing Fast Refresh warning** at
`HistoryPeriodFilter.tsx:34`. Node 22.23.2 / npm 10.9.8 were used with existing
installed dependencies. `frontend-checks.txt` contains the console output;
the initial documentation-label assertion failure is explained in the evidence
README. Its obsolete console dump was removed; the passing output is retained.
No test assertions were weakened.

Decision: **CONDITIONAL**. Automated verification does not establish the build
used in the C12 human session or replace its missing original SQL output.
C12's ONLINE criterion was unmet; no prior amendment is evidenced. The earlier
Compose/runtime smoke and independent clean-checkout review remain historical
evidence; they were not repeated as part of this backend rerun.

## Historical post-review status — 5 December 2026

The security and consistency fixes now in the working tree are newer than the evaluated commit `69d9c2ab6696d70a5ea0eaeef593e22983961058`. The READY decision and execution results below remain valid only for the identified historical revisions; they do not establish release readiness for these new changes. Current decision: **CONDITIONAL until the verified working tree is committed and that final revision is identified**. On this working tree, frontend tests passed 20/20 across all test files, typecheck and production build passed, and lint had 0 errors with 1 existing Fast Refresh warning. The complete backend suite passed **57/57** on 5 December 2026 in a Linux/Maven container using Java 21.0.12 and isolated PostgreSQL 17.11; Flyway applied all 16 migrations through V16. Backend `mvnw -DskipTests package` also compiled successfully. A fresh isolated Compose build/start passed: PostgreSQL became healthy, frontend returned HTTP 200, and the unauthenticated slots API returned 403. A runtime smoke check denied cross-teacher slot creation (403), created an owner slot and PENDING student request, and verified the teacher notification could neither be listed nor marked read by the student, even with a forged `userId` query. The temporary Compose project and database container are removed after verification. The current checks apply to this working tree; they must not be attributed to an uncommitted SHA.

## Historical reassessment of commit 69d9c2a — 5 December 2026

This reassessment superseded the stale C09 status recorded on 16 November for the exact revision below. It incorporates the completed baseline test and cutoff alignment documented in C08, the backend and Compose checks on the identified commit, and the frontend/dependency checks from 5 December. It does not cover the later review changes in the working tree; see the post-review status above.

| Item | Current identification |
|---|---|
| Repository revision | `main@69d9c2ab6696d70a5ea0eaeef593e22983961058` (`Fix/all before end`, 5 Dec 2026) |
| Verified backend code revision | `dab241327841908d39a442b909f3b79cf977727e`; backend source is unchanged between this tested commit and the C09 assessment revision `69d9c2ab6696d70a5ea0eaeef593e22983961058` |
| C08 implementation | PR #67 merge `3a49a89`; original implementation commit `a5cf9d9` has the same source tree |
| Before-change baseline | `main@99210f0`, Flyway V14 |
| Frontend check environment | Windows, Node `v22.22.3`, npm `11.15.0`; commit `dab241327841908d39a442b909f3b79cf977727e`, checked 5 Dec 2026 |
| Decision at that revision | **READY for the evaluated C09 scope** — backend suite and Compose passed on the identified commit, including concurrent scheduler coverage and measurable cutoff-delay logs. The team accepts log-based observation; dedicated operational alerting is not required for that release assessment. |

### C08 status and cutoff

The old statement that **TC-C08-02 is BLOCKED** is superseded. The test was completed on 22 November 2026 against the unchanged before-change baseline `main@99210f0`. An isolated database fixture prepared the historical `PENDING` state; the real HTTP/security/service/persistence approval path returned HTTP 200, and committed SQL readback showed `CONFIRMED`. This validates the old baseline behavior; it is not a test of the new scheduler.

The three-hour boundary is also aligned in the current implementation. Creation and availability require `startsAt > now + 3 h`; at exactly three hours creation returns 409 and the slot is not offered. The post-change PostgreSQL persistence test for the exact boundary and one second beyond it passed 3/3 on 22 November. The corresponding implementation and evidence are recorded in [`intent-and-change.md`](intent-and-change.md) and [`evidence-and-evolution.md`](evidence-and-evolution.md).

### Dependency audit and decision

Before remediation on 5 December, `npm audit` reported two development-only transitive vulnerabilities: `cross-spawn@7.0.6` (Critical) and `minimatch@11.0.8` (Low). The production-only audit reported zero vulnerabilities. Because patched versions were available, the decision was to remediate the development dependencies before release. `npm audit fix` updated the lockfile to `cross-spawn@7.1.2` and `minimatch@11.0.10`. A subsequent full `npm audit` reported **0 vulnerabilities**. No direct package dependency or application runtime code was changed.

### Verification evidence

| Check | Version/date | Actual result |
|---|---|---|
| Frontend tests | C09 assessment revision `69d9c2ab6696d70a5ea0eaeef593e22983961058`, 5 Dec 2026 | PASS — 15 tests in 5 files |
| Frontend formatting | Same assessment revision and date | PASS — `npm run format:check`; all files match Prettier formatting |
| Frontend typecheck | Same assessment revision and date | PASS — `npm run typecheck` |
| Frontend production build | Same assessment revision and date | PASS — `npm run build` |
| Frontend lint | Same assessment revision and date | PASS — 0 errors; 1 existing Fast Refresh warning at `HistoryPeriodFilter.tsx:34` |
| Full dependency audit | Updated lockfile, 5 Dec 2026 | PASS — 0 vulnerabilities; patched versions are `cross-spawn@7.1.2` and `minimatch@11.0.10` |
| Backend full suite, C08 change | Final C08 working tree on 22 Nov 2026; evidence recorded in `0403f72`, but no separate tested SHA is stated | PASS — 47/47. Includes create/availability at the exact cutoff. This run predates the C10 outage-handling changes. |
| Backend full suite, C10 change | C10 record reports `c79b072` plus the uncommitted logging fix. It does not record a separate Maven run date or tested SHA; the fix was later committed as `cf56a603b169ad5c092a6c066193c5077b08df4d` on 17 Nov 2026. | PASS — 46 tests, 0 failures, 0 errors, 0 skipped. This run predates the later C08 boundary correction. |
| Frontend suite in stored C08 evidence | Final working tree on 22 Nov 2026 | PASS — 13/13; typecheck/build passed, lint had 0 errors and 1 warning |
| Independent clean-checkout review | Candidate `e6e2e9c`, 22 Nov 2026 | PASS — another team member repeated the documented checks. This is historical evidence for that candidate, not a fresh review of the 5 Dec lockfile. |
| Compose build/start and Flyway V15 | C09 historical candidate evidence, 22 Nov 2026 | PASS — all three services started and the backend applied V15 to PostgreSQL 17.11. The current commit's separate rerun is recorded below. |
| Backend full suite | Commit `dab241327841908d39a442b909f3b79cf977727e`, 5 Dec 2026; Java 21.0.2; PostgreSQL 17.11; Flyway V15 | PASS — `.\mvnw.cmd test`, 50 tests, 0 failures, 0 errors, 0 skipped. The suite includes an actual PostgreSQL test with two concurrent scheduler instances; one reservation is transitioned once, with one history entry and notification. |
| Backend full suite, current working tree | 5 Dec 2026; Java 21.0.12 in Linux/Maven container; isolated PostgreSQL 17.11; Flyway V16 | PASS — `mvn -B -q test`, 57 tests, 0 failures, 0 errors, 0 skipped. Includes backend API/security and PostgreSQL persistence tests. Result belongs to the reviewed working tree, not a final commit SHA. |
| Expiry delay measurement | Commit `dab241327841908d39a442b909f3b79cf977727e`, 5 Dec 2026 | PASS — a fixed-clock test reports a maximum delay of 7,200,000 ms for a reservation processed two hours after the three-hour cutoff. Scheduler emits structured success/failure logs with `cancelledCount`, `maxCutoffDelayMs`, and `durationMs`; Compose logs showed successful polls with zero delay. |
| Compose build/start and runtime | Commit `dab241327841908d39a442b909f3b79cf977727e`, 5 Dec 2026 | PASS — `docker compose up -d --build`; backend and frontend images built, all three services started, PostgreSQL 17 healthy, and backend startup logs confirm schema V15 and successful scheduler polling. Frontend returned HTTP 200; unauthenticated backend API returned HTTP 403 as expected by its security configuration. |

The detailed historical C08 test results and the separately identified baseline test are in [`evidence-and-evolution.md`](evidence-and-evolution.md) and `docs/evidence/C08_baseline_TC-C08-02_2026-11-22/`.

### Remaining limitations

- Multi-scheduler concurrency is covered by a PostgreSQL-backed test: two scheduler instances racing over the same expired reservation produce one cancellation, one history entry, and one notification.
- Scheduler delay is measured and emitted on every poll as `maxCutoffDelayMs`; the log also reports cancelled count and poll duration. The team accepts reviewing these logs and does not require centralized alerting for this release.
- Backend downtime delays automatic processing until recovery; synchronous checks on reservation reads and late approval provide additional safeguards.
- The team accepts log-based operational observation for this release; the scheduler metric does not route alerts to operators.
- The historical backend and Compose verification above is tied to commit `dab241327841908d39a442b909f3b79cf977727e`; the new 57/57 backend result is for the current uncommitted working tree. Frontend tests/typecheck/lint/build and Prettier were rerun on the same working tree; the dependency audit was checked against the lockfile on 5 Dec 2026.

## Historical C09 snapshot — 16 November 2026

The original C09 candidate was assessed before the 22 November follow-up. Its recorded values (45 backend tests, 12 frontend tests, TC-C08-02 blocked, the cutoff mismatch, and zero audit findings) describe that historical snapshot only. The baseline issue and cutoff mismatch were subsequently resolved; the dependency audit was rerun and the development dependencies were patched on 5 December. Do not use the historical `BLOCKED` or `0 vulnerabilities` statements as the current status.
