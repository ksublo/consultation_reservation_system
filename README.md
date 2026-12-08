# Rezervační systém konzultací

Webová aplikace pro rezervaci konzultačních termínů na univerzitě. Studenti si vybírají dostupné termíny a žádají o konzultaci; pedagogové termíny vytvářejí a žádosti schvalují.

## Technologie

| Část                 | Technologie                 | Umístění                                   |
| -------------------- | --------------------------- | ------------------------------------------ |
| Uživatelské rozhraní | React, Vite, TypeScript     | `frontend/`                                |
| Serverové rozhraní   | Java 21, Spring Boot, Maven | `backend/`                                 |
| Databáze             | PostgreSQL, Flyway          | `backend/src/main/resources/db/migration/` |

## Rychlé spuštění

Vyžaduje Docker Desktop:

```sh
docker compose up --build
```

| Služba      | Adresa                  |
| ----------- | ----------------------- |
| Aplikace    | <http://localhost:5173> |
| Backend API | <http://localhost:8080> |
| PostgreSQL  | `localhost:5432`        |

Služby zastavíte příkazem `docker compose down`. Podrobnosti jsou v [návodu k Dockeru](DOCKER.md).

## Vývoj

Frontend:

```sh
cd frontend
npm install
npm run dev
```

Další frontendové příkazy: `npm run build`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run format` a `npm run format:check`.

Backend spusťte s nakonfigurovaným PostgreSQL připojením z `backend/`:

```sh
bash ./mvnw spring-boot:run -Dspring-boot.run.profiles=local
```

Ve Windows použijte `mvnw.cmd`. Formátování zajišťuje Google Java Format (`mvn fmt:format`, `mvn fmt:check`).

Backendové testy vyžadují Java 21 a PostgreSQL. Reprodukovatelný postup s izolovanou testovací databází je v [DOCKER.md — Backend verification](DOCKER.md#backend-verification).

## Dokumentace

Projektové podklady a rozhodnutí jsou v `docs/`; aplikační dokumentace je zobrazena v obou jazycích v `frontend/src/features/docs/`.

| Dokument                                                                   | Obsah                                                        |
| -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| [`docs/intent-and-change.md`](docs/intent-and-change.md)                   | Záměr projektu, uživatelé, pravidla a C08 change request     |
| [`docs/architecture-and-decisions.md`](docs/architecture-and-decisions.md) | Architektura, datový model a technická rozhodnutí včetně C08 |
| [`docs/evidence-and-evolution.md`](docs/evidence-and-evolution.md)         | Testovací evidence, výsledky etap a omezení                  |
| [`docs/deployment-development.md`](docs/deployment-development.md)         | Vývojové a nasazovací podklady                               |
| [`C06_Assessment_consultation_reservation_system.md`](C06_Assessment_consultation_reservation_system.md) | Původní hodnocení C06 předané hodnotícím týmem |
| [`docs/C06_Assessment_consultation_reservation_system.md`](docs/C06_Assessment_consultation_reservation_system.md) | Vyplněné stanovisko týmu a přehled oprav nálezů C06 |
| [`docs/C11_validation_plan.md`](docs/C11_validation_plan.md)               | Plán čtyř metod validace C11; metoda B je provedena v C12   |
| [`docs/C12_validation_execution_template.md`](docs/C12_validation_execution_template.md) | Výsledky rozhovoru, praktické sondy B a databázového readbacku |
| [`docs/diagrams/`](docs/diagrams/)                                         | Zdrojové a vykreslené diagramy                               |

Aplikační dokumentace používá české a anglické JSON soubory. Jednotlivé části jsou `c01`, `c02`, `c03a`, `c03b`, `c05`, `c07`, `c08`, `c09`, `c10`, `c11`, `c12` a `final`; C06 se načítá z Markdownu. Renderer a obsahový model jsou v `frontend/src/features/docs/DocumentationPage.tsx` a `documentation-model.ts`. Struktura a postup rozšíření jsou popsány v [`frontend/src/features/docs/README.md`](frontend/src/features/docs/README.md).

C08 dokumentuje automatické storno neschválených rezervací podle implementačního commitu `a5cf9d9` a [PR #67](https://github.com/ksublo/consultation_reservation_system/pull/67). Projektové dokumenty i česká a anglická aplikační verze zachovávají rozdíl mezi skutečně spuštěnými testy, neprovedeným baseline testem a neověřeným PR review.
