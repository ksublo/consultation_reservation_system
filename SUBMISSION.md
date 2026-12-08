# Final project submission — Consultify

## Working-tree review — 6 December 2026

The review started at `8fbad1e` and includes uncommitted documentation corrections,
the removal of the obsolete failed frontend log, a CI step that runs frontend
tests, and two additional tests covering all documentation tabs and section links
in Czech and English. Backend sources are unchanged. The clean backend rerun
passed **57/57** against the isolated PostgreSQL database; the updated frontend
passed **22/22**, typecheck, build and formatting. Lint has 0 errors and the same
existing Fast Refresh warning. The saved 20-test frontend report and source
hashes below describe the earlier verification snapshot, not these later edits.
No new human validation or deployment smoke test was performed.

An uncovered backend validation limitation remains: slot duration is converted
to whole minutes before checking the allowed durations, so extra seconds can be
accepted. The current suite does not cover that boundary. The C12 evidence gaps
listed below also remain open.

## 1. Identification

- **Project / domain:** Consultify — university consultation reservation system.
- **Team:** Consultify.
- **Members:** Fatima Tangatarova (`tan0075`); Kseniia Blokhina (`blo0021`).
- **Repository:** <https://github.com/ksublo/consultation_reservation_system>.
- **Submitted source baseline:** `fix/pre-submission-review@36f618694b727c01bdbb4c77317f6413eb49a575`. Application fixes are committed. This submission adds documentation/evidence corrections on top: `SUBMISSION.md`, `README.md`, `DOCKER.md`, the C05/C09/C12 records, bilingual frontend documentation for C05/C09/C12/FINAL, and `docs/evidence/C12_readback.sql` plus `docs/evidence/submission-verification-2026-12-06/`. Application implementation and test sources are unchanged. This explicitly identifies the differences from the baseline; if packaging a later implementation, update the version and verification scope.
- **Build/run/test:** From the repository root, run `docker compose up --build`; see `README.md` and `DOCKER.md`. Backend tests: `bash backend/mvnw -f backend/pom.xml test` (Windows: `backend\mvnw.cmd -f backend/pom.xml test`). Use Java 21 and the isolated PostgreSQL setup in `DOCKER.md`, “Backend verification”. Frontend: `cd frontend`, `npm ci`, then `npm test`, `npm run typecheck`, `npm run build`, `npm run lint`. Cloud deployment is separately described in `docs/deployment-development.md`.
- **Test data/configuration:** Flyway migrations and seed data are under `backend/src/main/resources/db/migration/`. Follow `DOCKER.md` and `docs/deployment-development.md`. Use local example configuration only; do not put real passwords, access tokens, or participant identity data into the submission.

## 2. Product status

| Function / rule | Specified | Designed | Implemented | Verified | Evidence or known gap |
|---|---|---|---|---|---|
| Create Reservation | YES | YES | YES | Verified on identified source baseline | C02 OP-01 / `REQ-01`; `ReservationService.create`; creation, validation and PostgreSQL tests in `backend/src/test/java/consultation_reservation_backend/`. Fresh 57/57 backend suite passed on 6 Dec 2026 against isolated PostgreSQL 17.11, Flyway V16; saved reports in `docs/evidence/submission-verification-2026-12-06/`. |
| Check Availability | YES | YES | YES | Verified on current working tree | C02 OP-02 / `REQ-02`; availability API, three-hour cutoff, frontend checks and PostgreSQL-backed backend suite are documented in C08/C09 evidence. |
| Confirm Reservation | YES | YES | YES | Verified on current working tree | C02 OP-05 / `REQ-05`; approval transition, authorization and persistence are covered by the 57/57 backend suite. |
| Cancel Reservation | YES | YES | YES | Verified on current working tree | C02 OP-04 / `REQ-04`; actor identity, ownership, lifecycle history and notification behavior are covered by authorization and PostgreSQL persistence tests in the 57/57 suite. |
| Approval workflow (C02 v0.2) | YES | YES | YES | Historical evidence | New requests are `PENDING`; the term is confirmed only by the teacher's approval. See `docs/evidence-and-evolution.md` (Evidence C02) and C12 execution record. |
| Relevant business rules / invariant | YES | YES | YES | YES, within recorded scope | Active reservations prevent double booking; only the slot owner can approve; cutoff behavior and automatic expiry are covered in C08/C09 evidence. C09 release assessment is for its evaluated scope, not a claim of population-wide usability or unrestricted production readiness. |

## 3. Declared completed functionality

- **Selected functionality:** Teacher approval of a student's pending consultation request (`PENDING → CONFIRMED`), including authorization and persistent lifecycle evidence.
- **User goal and outcome:** A student submits a request for a consultation slot. The teacher who owns that slot reviews and approves it; the student can distinguish a submitted request from a confirmed consultation. Approval records the state transition and related history/notification in the application.
- **Relevant scenarios:** C02 `c02-approve` (OP-05 — Approve Reservation v0.2), `c02-3` (Create Reservation), `c02-4` (Check Availability), `c02-5` (Confirm Reservation), `c02-6` (Cancel Reservation), and `c02-8` (rules).

| Existing artifact / claim | Exact path and locator |
|---|---|
| Requirements, scenarios and acceptance conditions | `frontend/src/features/docs/c02/cs.json` and `en.json`, section IDs `c02-approve`, `c02-3`–`c02-6`, `c02-8`; baseline and approval change in `docs/evidence-and-evolution.md`, “Evidence C02”. |
| Use case, activity/state views, rules and invariants | C02 diagrams and rules in `frontend/src/features/docs/c02/`; domain/lifecycle context in `docs/intent-and-change.md`; approval state and constraints in `docs/architecture-and-decisions.md`, C05 Detailed Design. |
| Architecture, interfaces, decisions | `docs/architecture-and-decisions.md`, “C03 — Část A: AS-IS mapování scénáře”, “ADR-01 — Odkud pochází identita při schválení a zrušení rezervace?” and its 2026-10-26 follow-up. |
| Design sequence and class diagrams | `docs/diagrams/c05-approval-sequence.svg`; `docs/diagrams/c05-reservation-lifecycle.dot`; related C05 diagrams are also bundled under `frontend/src/assets/docs/`. |
| Detailed design and logic branches | `docs/architecture-and-decisions.md`, “C05 Detailed Design” historical baseline plus its current-design notice and C08 extension. C07 added locking; C08 added the cutoff branch that commits automatic cancellation before returning 409. These supersede the historical unlocked/no-write rejection contract. |
| Implementation and persistence | `backend/src/main/java/consultation_reservation_backend/service/ReservationService.java`, method `approve`; related `Reservation` domain and history/notification services in the same source tree. |
| Verification cases | `backend/src/test/java/consultation_reservation_backend/ReservationApprovalDesignTests.java`; `ReservationApprovalPersistenceTests.java`; `ReservationAuthorizationTests.java`; expiry and boundary cases in `ReservationExpiryPersistenceTests.java`. |
| Executed results / version | `docs/C09_release_candidate.md`, “Submission verification — 6 December 2026”; `docs/evidence/submission-verification-2026-12-06/`. Fresh clean backend suite: 57/57 on the unchanged backend sources of `36f6186`, Java 21.0.12, isolated PostgreSQL, Flyway V16. Historical runs remain separately scoped; they are not attributed retroactively to this SHA. |
| Related change, validation and operations evidence | `docs/evidence-and-evolution.md` (C03/C05/C08/C10); `docs/C11_validation_plan.md`; `docs/C12_validation_execution_template.md` (method B, one participant, local execution and PostgreSQL readback). |

- **Known limitations / unverified claims:** C12 is one local session with one participant. Its tested application revision `b9e1c782f4e82692d9c05fa397264e2aafdc11d3` is recorded as confirmed by the moderator. The ONLINE condition was unmet (OFFLINE was selected); no prior protocol amendment is evidenced. The original SQL output remains unavailable; `docs/evidence/C12_readback.sql` is a recovery query, not the original session evidence. C11 A/C/D remain plans, as permitted by the assignment. C12 does not establish population-wide accessibility, long-term learnability or real teacher response times. Fresh automated verification does not recreate that human study. Compose/runtime evidence remains historical; scheduler monitoring is log-based.

## 4. Index of existing deliverables

| Assignment | Existing artifact locations, version / evidence / gap |
|---|---|
| C01 — Project Frame, review, engineering spike, walking skeleton | Project records: `docs/intent-and-change.md` and the C01 engineering spike in `docs/evidence-and-evolution.md`. Frontend section: `frontend/src/features/docs/c01/cs.json` and `en.json`. |
| C02 — Specification v0.1/v0.2, approval change, behavior verification | Frontend section: `frontend/src/features/docs/c02/cs.json` and `en.json`. C02 evidence in `docs/evidence-and-evolution.md` identifies the historical baseline/tag and current integrated baseline. |
| C03–C04 — AS-IS, architecture, decisions, design, implementation/conformance | Project record: `docs/architecture-and-decisions.md` (C03, ADR-01, and C03B L2 quality/measurement concern and decision). Frontend sections: `frontend/src/features/docs/c03a/cs.json` and `en.json` (C03A), plus `frontend/src/features/docs/c03b/cs.json` and `en.json` (C03B). C04 assessment is included in C03B L2; there is no separate C04 tab. |
| C05 — Detailed design, derived tests, execution and DD/code consistency | Project records: C05 Detailed Design in `docs/architecture-and-decisions.md`, “C05 DD Verification Evidence” in `docs/evidence-and-evolution.md`, and `docs/diagrams/`; backend approval design/persistence tests are listed above. Frontend section: `frontend/src/features/docs/c05/cs.json` and `en.json`. |
| C06 — Assessment of another team, received findings and owner disposition | Original received assessment: [`C06_Assessment_consultation_reservation_system.md`](C06_Assessment_consultation_reservation_system.md) at the repository root. Filled owner disposition and detailed repair table: `docs/C06_Assessment_consultation_reservation_system.md`; frontend section: `frontend/src/features/docs/c06/C06_Assessment_consultation_reservation_system.md`. The findings and accepted fixes are documented in the disposition and repair table. |
| C07/C08 (CP1) — A Technical Review, B Risks, C Six-slide Status Report | Source: `docs/C07_Complete_Assignment.html`; frontend sections: `frontend/src/features/docs/c07/cs.json` and `en.json`, and C08 at `frontend/src/features/docs/c08/cs.json` and `en.json`. Original PDFs: `frontend/public/docs/c07/AC07_Technicka_obhajoba.pdf` and `CC07_Executive_project_status.pdf`. Earlier C07 metrics remain a historical snapshot. |
| C08 — Controlled Change, baseline tests, impact/options and decision | Project records: `docs/intent-and-change.md`, `docs/architecture-and-decisions.md`, `docs/evidence-and-evolution.md`, and `docs/evidence/C08_baseline_TC-C08-02_2026-11-22/`. Frontend section: `frontend/src/features/docs/c08/cs.json` and `en.json`. |
| C09 — Change outcome, review, integration/regression, build/CI, clean checkout, release | Project evidence: `docs/C09_release_candidate.md` and `docs/evidence/submission-verification-2026-12-06/`. Frontend section: `frontend/src/features/docs/c09/cs.json` and `en.json`. Fresh backend verification is separated from historical Compose and clean-checkout review evidence. |
| C10 — Four operational situations, observed outcomes and logs | Project evidence: C10 in `docs/evidence-and-evolution.md` and current scheduler/deployment limits in `docs/C09_release_candidate.md`. Frontend section: `frontend/src/features/docs/c10/cs.json` and `en.json`. |
| C11 — All four validation plans A–D | Project plan: `docs/C11_validation_plan.md`; frontend section: `frontend/src/features/docs/c11/cs.json` and `en.json`. Four protocols are prepared; only method B was executed, as recorded in C12. |
| C12 — Executed validation, findings and conclusion | Execution record: `docs/C12_validation_execution_template.md`; frontend section: `frontend/src/features/docs/c12/cs.json` and `en.json`. Records the interview, local practical probe, moderator observations and read-only PostgreSQL readback. |

## 5. Final engineering conclusion

- **What can be delivered and demonstrated:** A student can find an available consultation slot and submit a request; a teacher can approve a pending request; lifecycle, authorization, history and persistence behavior are supported by the referenced tests and C09 backend evidence. C12 separately demonstrates one participant completing the local request flow without help and finding its pending status; it is a usability observation for that session, not a general usability claim.
- **Key decision and trade-off:** ADR-01 derives the actor identity from authenticated server-side identity and keeps lifecycle authorization/transition behavior in the service. This supports consistent ownership checks and truthful history; it centralizes the domain transition logic in the backend service.
- **Release decision:** **CONDITIONAL for the identified baseline plus documentation/evidence changes**. The fresh backend suite passed 57/57; see C09 for frontend checks and saved results. The historical READY decision and Compose smoke checks remain tied to their earlier scope. C12 evidence gaps prevent claiming full final-submission completeness; a later commit alone does not close those gaps.
