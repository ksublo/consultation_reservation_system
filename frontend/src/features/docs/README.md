# Documentation content

Each documentation part has its own folder and the same JSON shape for Czech
and English:

```text
docs/
  c01/cs.json
  c01/en.json
  c02/cs.json
  c02/en.json
  c03a/cs.json
  c03a/en.json
  c03b/cs.json
  c03b/en.json
  c05/cs.json
  c05/en.json
  c07/cs.json
  c07/en.json
  c08/cs.json
  c08/en.json
  c09/cs.json
  c09/en.json
  c10/cs.json
  c10/en.json
  c11/cs.json
  c11/en.json
  c12/cs.json
  c12/en.json
  final/cs.json
  final/en.json
```

Every file contains one document with `title` and `sections`. Each section has
an `id`, a `title` and a list of typed `blocks`. Use the existing block types:
`paragraph`, `list`, `table`, `code`, `note`, `image` and `checklist`. Tables
must have the same number of cells in every row as they have headers.

`documentation-model.ts` defines and validates this shared structure when the
app loads. `DocumentationPage.tsx` is the single renderer for every part and
both languages, so content files do not define their own visual styles.

When adding another part, create matching `cs.json` and `en.json` files with
the same structure, then add the part to `DocsSection`, `tabs`, imports and the
`documents` map in `DocumentationPage.tsx`. Format the files with
`npm run format` from `frontend/`.

C05 copies the design and verification sections from `docs/architecture-and-decisions.md`
and `docs/evidence-and-evolution.md`. Keep the Czech copy and English translation
in sync when those source sections change. Sequence diagram source is in
`docs/diagrams/c05-approval-sequence.svg`; its bundled copy is in
`frontend/src/assets/docs/`.

C07's complete assignment and filled project tables are in
`frontend/src/features/docs/c07/`. Regenerate the responsive standalone page
with `node docs/generate-c07-html.mjs`; its output is
`docs/C07_Complete_Assignment.html`.

C08 documents automatic cancellation of unapproved reservations. Its paired
files summarize the same CR, baseline, impact matrix, alternatives, decision,
verification evidence, and open follow-up as the project records. Keep results
separated by revision; do not mark a BLOCKED baseline case or unverified PR
review as complete.

C10 records the four operational trials from `docs/evidence-and-evolution.md`:
successful confirmation, domain conflict, database outage and recovery, and an
application restart. Keep API/log evidence separate from authoritative database
state, include only useful log excerpts, and do not turn ordinary domain
rejections into technical errors.

C11 presents the prepared product-validation plan from
`docs/C11_validation_plan.md`. Keep all four A–D protocols aligned with the real
seed data and lifecycle and preserve the participant/private-protocol separation.

C12 presents the completed method B execution record. Keep its Czech and English
copies aligned with `docs/C12_validation_execution_template.md` and preserve the
documented OFFLINE deviation from the planned ONLINE probe.

Final presents the filled submission index from the project-root
`SUBMISSION.md`. Keep its Czech and English copies aligned with that file and the
submission instructions in `Final_Project_Submission_CZ_EN.md`.
