# ApiTestingExamples

API testing with the [Karate](https://github.com/karatelabs/karate) framework (Maven + Java).

## Getting started

Clone the repo and use **Java 17** and Maven (see `java.version` in `pom.xml`). If Maven uses an older JDK, you may see errors such as:

`TestParallel has been compiled by a more recent version of the Java Runtime (class file version 61.0)...`

For feature files and JavaScript (`karate-config.js`, `poc/utils/utils.js`), install **Node.js** (LTS), then from the project root run:

```bash
npm install
```

If `npm install` fails, check your Node version (`nvm ls` / `node -v`) and switch to an LTS release if needed.

## Running functional tests

The main entry point is **`TestParallel`**, which runs all features under `classpath:poc` in parallel.

Default run:

```bash
mvn test -Dtest=TestParallel
```

### Tags

Filter scenarios with `karate.options`:

```bash
mvn test -Dtest=TestParallel -D"karate.options"="--tags @smoke"
```

Add tags in `.feature` files as needed (e.g. `@smoke` on a `Scenario`).

### Environment

Default `karate.env` is **`dev`** (see `karate-config.js`). Override:

```bash
mvn test -Dtest=TestParallel -D"karate.env"=staging
```

Optional JVM properties used by the sample config include `api.base.host` (HTTP host for `baseUrl`).

### IDE: Karate Runner (VS Code)

You can use the [Karate Runner](https://marketplace.visualstudio.com/items?itemName=kirkslota.karate-runner) extension for Visual Studio Code to run individual scenarios.

Example `settings.json` snippets:

```json
{
  "karateRunner.karateRunner.default": "Karate Cli: Command Line Args",
  "java.jdt.ls.java.home": "C:\\path\\to\\jdk-17",
  "maven.terminal.useJavaHome": true,
  "karateRunner.karateCli.overrideKarateRunner": true,
  "karateRunner.karateRunner.promptToSpecify": false
}
```

See also [Karate IDE support](https://github.com/karatelabs/karate/wiki/IDE-Support).

## Viewing results

After a run:

- **Karate HTML:** under `target/surefire-reports` (e.g. `karate-summary.html`).
- **Aggregated Cucumber-style HTML:** `target/cucumber-html-reports/overview-features.html` (from `TestParallel.generateReport`).

Open the files in a browser (use the absolute path to your project folder).

## Linters

Karate uses Gherkin feature files and JavaScript (config + `poc/utils/utils.js`). See **`styleguide.md`** for conventions.

- **Java:** Checkstyle and PMD run on **`mvn verify`**.
- **Gherkin:** [gherkin-lint](https://github.com/vsiakka/gherkin-lint) with custom rules under `rules/` — `npm run lint` (requires `.gherkin-lintignore` so `target/` is excluded).
- **JavaScript:** ESLint (Airbnb base, `.eslintrc.json`) — `npm run lint:js`.
- **Both:** `npm run lint:all`.

Run linters before opening a PR when you change features or JS.

## Project layout

| Item | Role |
|------|------|
| `src/test/java/karate-config.js` | Karate environment and `config` map |
| `src/test/java/poc/utils/utils.js` | Shared JS helpers (`config.utils`) |
| `src/test/java/poc/api/TestParallel.java` | Parallel runner + Cucumber HTML report |
| `src/test/java/poc/api/ApacheHttpClientFixEOF.java` | HTTP client workaround for empty chunked bodies |
| `src/test/java/poc/**/*.feature` | API scenarios |
