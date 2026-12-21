# PlaywrightCucumber

Enterprise Playwright + Cucumber test automation framework for TypeScript, covering Playwright UI/API tests and Gherkin BDD tests.

## 1. Framework overview

The repository provides reusable configuration, environment-specific settings, Playwright test runners, Cucumber step definitions, API checks, failure evidence, and GitHub Actions CI.

The framework has two valid test styles:

- Native Playwright tests in `tests/ui/**/*.spec.ts` and `tests/api/**/*.spec.ts`
- Cucumber BDD tests in `tests/bdd/features/**/*.feature`

## 2. Framework objectives

- Provide a beginner-friendly, maintainable QA starting point
- Support QA, staging, and production configuration
- Support Chromium, Firefox, and WebKit
- Capture screenshots, traces, videos, HTML reports, JUnit XML, and Cucumber reports
- Run smoke and regression suites locally and in GitHub Actions

## 3. Technology stack

- Node.js 22+
- npm
- TypeScript
- Playwright Test
- Cucumber 12
- ESLint 9
- Prettier
- GitHub Actions
- Allure reporters

## 4. Prerequisites

Install Git and Node.js 22 or newer. Verify the installation:

```bash
git --version
node --version
npm --version
```

On macOS, Windows, or Linux, Node.js 22 should be available via your normal package manager or Node.js installer.

## 5. Clone and initial setup

From a terminal:

```bash
git clone <your-fork-url>
cd PlaywrightCucumber
npm ci
npx playwright install --with-deps
npm run typecheck
npm run lint
```

`npm ci` installs the exact locked dependencies. `npx playwright install --with-deps` installs supported browsers and Linux system dependencies. Typecheck and lint confirm the project starts clean.

## 6. Project structure

```text
.github/workflows/ci.yml     GitHub Actions pipeline
config/environments/*.env    Environment templates
config/environment.type.ts   Environment configuration type
src/config/environment.ts    Runtime configuration loader
src/core/                   Browser lifecycle helpers
src/pages/                  Page Object Model classes
src/api/                    API request helpers
src/fixtures/               Shared Playwright fixtures
src/data/                   Test data
src/utils/                  Logging and reusable utilities
tests/ui/                   Native Playwright UI tests
tests/api/                  Native Playwright API tests
tests/bdd/features/         Gherkin feature files
tests/bdd/step-definitions/ Cucumber step implementations
tests/bdd/support/          Cucumber browser lifecycle and world
reports/                    Generated reports
docs/                       Architecture and lifecycle guides
```

Avoid changing `package-lock.json` manually and avoid changing generated `reports/`, `test-results/`, or `allure-results/` files.

## 7. Architecture

### 7.1 High-level architecture

```mermaid
flowchart LR
    DEV[Developer or CI] --> CMD[NPM scripts]
    CMD --> PW[Playwright Test]
    CMD --> CU[Cucumber runner]

    PW --> CFG[Environment configuration]
    CU --> CFG

    CFG --> ENV[qa / staging / production env files]
    CFG --> SHELL[Shell variables and .env]

    PW --> UIF[UI tests]
    PW --> APF[API tests]
    CU --> FEAT[Gherkin features]

    UIF --> PO[Page Objects]
    FEAT --> STEPS[Step definitions]
    STEPS --> PO
    APF --> API[API client]
    STEPS --> API

    PO --> APP[Application under test]
    API --> APP

    PW --> REPORTS[Playwright HTML, JUnit, Allure]
    CU --> CREPORTS[Cucumber HTML, JSON, JUnit, Allure]
    REPORTS --> ART[Local reports or CI artifacts]
    CREPORTS --> ART
```

The framework has two supported entry paths. Native Playwright tests provide direct TypeScript control for UI and API automation. Cucumber features provide business-readable scenarios backed by thin step definitions. Both paths share environment configuration and reusable framework abstractions.

The major architectural boundaries are:

| Boundary                | Responsibility                                                 | Location                                                                               |
| ----------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Entry and orchestration | Selects suites, browsers, tags, workers, and reporters         | `package.json`, `playwright.config.ts`, `cucumber.js`, `.github/workflows/ci.yml`      |
| Configuration           | Normalizes environment variables and validates runtime values  | `src/config/environment.ts`, `config/environment.type.ts`, `config/environments/*.env` |
| UI behavior             | Encapsulates page and component interactions                   | `src/pages/`, `src/components/`                                                        |
| API behavior            | Builds and executes API requests                               | `src/api/`                                                                             |
| Shared setup            | Provides reusable fixtures, lifecycle hooks, logging, and data | `src/fixtures/`, `src/core/`, `src/utils/`, `src/data/`                                |
| Executable tests        | Defines native scenarios and Gherkin behavior                  | `tests/ui/`, `tests/api/`, `tests/bdd/`                                                |
| Evidence                | Produces reports and failure artifacts                         | `reports/`, `test-results/`, `allure-results/`                                         |

### 7.2 Low-level architecture

#### Native Playwright flow

```mermaid
sequenceDiagram
    participant Script as npm script
    participant Config as Playwright config
    participant Env as Environment loader
    participant Browser as Playwright browser
    participant Test as Spec / fixture
    participant Sut as System under test
    participant Report as Reporter and artifacts

    Script->>Config: Start Playwright
    Config->>Env: Read normalized environment
    Env-->>Config: EnvironmentConfig
    Config->>Browser: Launch selected project
    Browser->>Test: Create isolated page or API request context
    Test->>Sut: Perform UI/API actions
    Sut-->>Test: Page or HTTP response
    Test->>Test: Assert behavior
    Test-->>Browser: Failure or success
    Browser-->>Report: Screenshots, trace, video, JSON/JUnit/HTML/Allure data
```

Native execution uses `playwright.config.ts` to apply:

- `testDir: ./tests`
- full parallelism
- CI retries of two and two workers
- local retries/workers from `EnvironmentConfig`
- the selected Chromium, Firefox, or WebKit project
- failure-only screenshots, traces, and videos
- list, JUnit, HTML, and Allure reporters

#### Cucumber flow

```mermaid
sequenceDiagram
    participant CLI as cucumber-js
    participant Feature as .feature
    participant World as CustomWorld
    participant Hooks as Cucumber hooks
    participant Steps as Step definitions
    participant Frame as Page/API abstractions
    participant Sut as System under test

    CLI->>Feature: Discover scenarios
    Feature->>CLI: Apply tags and scenario
    CLI->>Hooks: BeforeAll launch browser
    CLI->>World: Create world per scenario
    CLI->>Hooks: Before create page and API context
    Feature->>Steps: Match Gherkin step
    Steps->>Frame: Call page or API behavior
    Frame->>Sut: Perform action
    Sut-->>Steps: Response or UI state
    Steps->>Steps: Assert scenario outcome
    Hooks-->>CLI: Attach failure screenshot and dispose resources
    CLI->>Hooks: AfterAll close browser
```

The Cucumber world owns the scenario-level `Page`, `BrowserContext`, and `APIRequestContext`. `BeforeAll` starts one browser shared by the run, while `Before` and `After` isolate each scenario. `After` attaches a screenshot for failed scenarios and closes scenario resources; `AfterAll` closes the browser.

### 7.3 Framework design

The framework follows a layered test design:

1. **Configuration layer** converts environment inputs into an immutable, typed configuration object.
2. **Execution layer** owns runner lifecycle and reporting.
3. **Reusable behavior layer** contains base pages, API helpers, fixtures, logger utilities, and static data.
4. **Scenario layer** contains test intent and assertions.
5. **Evidence layer** captures pass/fail data and artifacts.

Design rules:

- A test or scenario expresses user or system behavior; setup belongs in fixtures or hooks.
- A page object exposes application behavior and stable locators, not assertions about a scenario.
- A step definition remains thin and delegates UI/API work.
- Static test data belongs in `src/data/`; environment-specific values belong in environment configuration.
- Assertions belong in test or step code. Shared helpers may expose response-status assertions, but should not hide scenario intent.
- Browser and API resources are created per test/scenario and closed deterministically.
- New suites should reuse existing npm scripts, configuration, tagging, and reporting conventions.

## 8. Configuration setup

Copy the example only if local overrides are needed:

```bash
cp .env.example .env
```

Supported variables:

| Variable         | Purpose                               | Default             |
| ---------------- | ------------------------------------- | ------------------- |
| `ENV`            | qa, staging, or production            | qa                  |
| `BASE_URL`       | UI application URL                    | Empty               |
| `API_BASE_URL`   | API base URL                          | https://httpbin.org |
| `BROWSER`        | chromium, firefox, or webkit          | chromium            |
| `HEADLESS`       | true or false                         | true                |
| `TIMEOUT`        | Test timeout in milliseconds          | 30000               |
| `ACTION_TIMEOUT` | Action/expect timeout in milliseconds | 10000               |
| `RETRIES`        | Local Playwright retries              | 1                   |
| `WORKERS`        | Local Playwright worker count         | 4                   |

Shell variables override `.env`. `.env` overrides checked-in environment files. `.env` is ignored by Git.

## 9. Browser and environment execution

```bash
npm run test:qa
npm run test:staging
npm run test:production
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Run an environment and browser directly:

```bash
ENV=qa BROWSER=webkit HEADLESS=true npx playwright test
```

On Windows PowerShell, use:

```powershell
$env:ENV="qa"; $env:BROWSER="chromium"; npx playwright test
```

UI template tests are skipped until `BASE_URL` is set.

## 10. Credentials and secrets

Do not commit passwords or tokens. For local credentials, add variables to `.env` and update code to read `process.env.YOUR_SECRET`. For GitHub Actions, configure repository secrets under **Settings > Secrets and variables > Actions**.

Secrets must be passed as environment variables in the workflow and referenced by `${{ secrets.NAME }}`. The current public smoke suite does not require credentials.

## 11. First test and all tests

Run the first Playwright smoke test:

```bash
npm run test:smoke
```

Run every Playwright test:

```bash
npm test
```

Run UI/API suites:

```bash
npm run test:ui
npm run test:api
```

Run Cucumber:

```bash
npm run bdd
npm run bdd:smoke
npm run bdd:regression
```

Expected result: Playwright prints pass/fail results, generates reports, and exits with status `0` on success.

## 12. Specific tests, tags, headed mode, and parallel mode

Run a file:

```bash
npx playwright test tests/ui/example.spec.ts
```

Run a test name:

```bash
npx playwright test -g "Playwright is configured"
```

Run native smoke or regression tags:

```bash
npm run test:smoke
npm run test:regression
```

Native tags are test title tags such as `@smoke`. Cucumber tags are Gherkin tags such as `@api`, `@smoke`, and `@regression`.

Run headed:

```bash
npm run test:headed
npm run bdd:headed
```

Run parallel:

```bash
npx playwright test --workers=4
npm run bdd:parallel
```

## 13. Add or update tests

Native Playwright test example:

```typescript
import { test, expect } from '@playwright/test';

test('login page displays welcome text @smoke', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toBeVisible();
});
```

Add it to `tests/ui/` or `tests/api/`. Use descriptive test names and Playwright locators. Prefer `getByRole`, `getByLabel`, and `getByText` over brittle CSS/XPath locators.

Update existing tests only in the relevant file. Keep setup and reusable behavior in fixtures, page objects, or utilities.

## 14. Page Objects and test data

Page Objects belong in `src/pages/` and should extend `BasePage`. A Page Object owns locators and page behavior, while the test owns scenario intent and assertions.

Static test data belongs in `src/data/test-data.ts`. Environment-dependent values belong in environment variables, not test data.

Example:

```typescript
const loginButton = page.getByRole('button', { name: 'Sign in' });
await loginButton.click();
```

## 15. Reports

After Playwright tests:

- HTML: `reports/playwright/html/index.html`
- JUnit: `reports/playwright/junit.xml`
- Traces/videos/screenshots: `test-results/`

Open the HTML report:

```bash
npm run report:playwright
```

After Cucumber tests:

- HTML: `reports/cucumber/report.html`
- JSON: `reports/cucumber/report.json`
- JUnit: `reports/cucumber/junit.xml`

Allure data is written to `allure-results/`. Generate an Allure report only when Allure CLI is available:

```bash
npm run report:allure
```

## 16. Debugging failures

1. Run only the failing test.
2. Run headed mode or `npm run test:debug`.
3. Open `test-results/` for traces, videos, screenshots, and Playwright error context.
4. Inspect console output and Cucumber attachments.
5. Re-run with `DEBUG=true` to enable debug logging.

```bash
npx playwright test tests/ui/example.spec.ts --workers=1
DEBUG=true npm test
```

## 17. Common troubleshooting

| Problem                       | Resolution                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| Missing browser               | Run `npx playwright install`                                                        |
| Unsupported BROWSER           | Use chromium, firefox, or webkit                                                    |
| UI template navigates nowhere | Set `BASE_URL` in `.env` or shell                                                   |
| API connection failure        | Verify `API_BASE_URL` and network/DNS access                                        |
| `npm ci` cannot install       | Delete no source files; run `npm install` only if the lock is intentionally updated |
| Cucumber undefined step       | Add or rename the step definition and match Gherkin text exactly                    |
| CI browser missing            | CI installs browsers in `.github/workflows/ci.yml`                                  |

## 18. Git and GitHub workflow

### Fork and clone

1. Open the original repository in GitHub and select **Fork**.
2. Clone the fork:

```bash
git clone https://github.com/<your-user>/PlaywrightCucumber.git
cd PlaywrightCucumber
git remote add upstream https://github.com/trambak1912/PlaywrightCucumber.git
```

### Branch, commit, push

```bash
git switch -c feature/my-test-update
npm run typecheck
npm run lint
npm test
git add <changed-files>
git commit -m "Add login smoke test"
git push -u origin feature/my-test-update
```

Create a pull request from your fork branch into `main` on the original repository. GitHub Actions validates the pull request.

## 19. CI/CD

Workflow: `.github/workflows/ci.yml`

Triggers:

- Push to `main` or `develop`
- Pull request to `main` or `develop`
- Daily schedule at 02:00 UTC
- Manual `workflow_dispatch`

Manual workflow options:

- Environment: qa, staging, production
- Browser: chromium, firefox, webkit
- Suite: smoke, regression, all

Push and pull request runs default to QA, Chromium, smoke. Scheduled runs also use smoke. The workflow installs dependencies, installs the selected browser, validates TypeScript, lints, runs tests, and uploads reports even on failure.

For GitHub secrets:

1. Open **Settings > Secrets and variables > Actions**.
2. Add repository secrets.
3. Reference them in workflow `env` or add a workflow input.
4. Never print secrets in logs.

## 20. Quality commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run format
npm run ci
```

`npm run ci` is the public, browser-independent static validation plus smoke Playwright/Cucumber entry point. Run Playwright browser tests after installing browsers.

## 21. Best practices

- One test should verify one behavior.
- Keep tests independent; do not share mutable state.
- Add cleanup for created data.
- Use stable locators and explicit assertions.
- Add `@smoke` or `@regression` tags deliberately.
- Keep credentials outside source control.
- Fix or remove flaky retries instead of masking them.
- Run lint, typecheck, and relevant tests before pushing.

## 22. Frequently asked questions

**Does `npm test` require an application URL?** No. The UI templates skip while `BASE_URL` is empty; API smoke tests use `API_BASE_URL`.

**Can I run Firefox or WebKit?** Yes. Install it with `npx playwright install firefox` or `npx playwright install webkit`, then use the matching script.

**Where are reports?** Under `reports/`, `test-results/`, and `allure-results/`.

**How do I add a feature branch?** Use `git switch -c feature/descriptive-name`.

## 23. Architecture Decision Records

Architecture Decision Records capture the decisions that shape framework behavior. They describe the accepted approach and its consequences; proposed changes should add a new ADR or update the relevant record.

### ADR-001: Support both native Playwright and Cucumber

- **Status:** Accepted
- **Decision:** Keep Playwright Test under `tests/ui/` and `tests/api/`, and Gherkin/Cucumber under `tests/bdd/`.
- **Context:** Some teams require rapid TypeScript API/UI coverage, while others need business-readable acceptance scenarios.
- **Consequences:** The repository maintains two test entry paths. Both share environment configuration and Playwright lifecycle primitives, but duplicate setup must be minimized.
- **Review trigger:** Introduce a unified runner only if runner-specific gaps can be removed without degrading test readability or maintainability.

### ADR-002: Centralize environment normalization

- **Status:** Accepted
- **Decision:** Load configuration through `src/config/environment.ts` and expose the typed `EnvironmentConfig` from `config/environment.type.ts`.
- **Precedence:** process environment and shell variables, then `.env`, then `config/environments/<ENV>.env`, then documented in-code defaults.
- **Context:** Native and Cucumber runners must receive identical environment values.
- **Consequences:** Invalid browser names and invalid/zero numeric values fail fast. Shell configuration remains suitable for local and CI overrides.
- **Review trigger:** Adopt a secret manager or remote configuration service when environments require secrets or values that cannot safely use `.env` or GitHub Actions inputs.

### ADR-003: Use isolated browser contexts

- **Status:** Accepted
- **Decision:** Use Playwright fixtures and Cucumber `Before`/`After` hooks to isolate scenario state.
- **Context:** Shared browser state creates order dependencies and makes parallel failures difficult to diagnose.
- **Consequences:** Local storage, cookies, and page state do not cross scenarios. Each scenario pays context startup and cleanup cost.
- **Review trigger:** Share state only if it is deliberately immutable or if an explicit session-fixture pattern is introduced and justified.

### ADR-004: Keep Page Objects and step definitions thin

- **Status:** Accepted
- **Decision:** Page Objects own UI locators and reusable behavior; step definitions translate Gherkin intent into framework calls; tests own scenario assertions.
- **Context:** Large step methods and assertion-heavy page objects couple behavior to a runner and reduce reuse.
- **Consequences:** Additional abstraction files may be needed, but test intent becomes easier to read and reuse.
- **Review trigger:** Extract component objects or application services when repeated behavior crosses several page objects.

### ADR-005: Preserve local and CI failure evidence

- **Status:** Accepted
- **Decision:** Generate HTML/JUnit/Allure evidence and retain Playwright traces, screenshots, and videos on failure.
- **Context:** CI and local debugging need actionable output without storing evidence for every successful run.
- **Consequences:** CI uploads reports even when tests fail. Retention and storage usage must be reviewed periodically.
- **Review trigger:** Change storage or retention when repository or CI limits are exceeded or compliance requirements are introduced.

## 24. Trade-off analysis

| Choice                                                    | Benefit                                                     | Cost or risk                                                 | Mitigation                                                                                |
| --------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Dual Playwright/Cucumber entry points                     | Supports fast technical tests and readable acceptance tests | More concepts, configuration, and runner-specific knowledge  | Share environment/configuration; keep step definitions thin; document each boundary       |
| Parallel native Playwright tests                          | Shorter feedback for independent tests                      | Higher resource use and more possible environment contention | Fully isolate state, limit CI workers, and use deterministic test data                    |
| Cucumber browser shared via `BeforeAll`                   | Reduces browser startup cost                                | Incorrect cleanup or shared state can leak across scenarios  | Create one context/page/API context per scenario and close it in `After`                  |
| Failure-only artifacts                                    | Keeps evidence focused and storage manageable               | No successful-run trace for a later regression               | Preserve reports and add explicit artifact capture only for debugging or high-value flows |
| Checked-in environment templates                          | Makes environments and defaults discoverable                | Secrets must never be stored in these files                  | Load `.env` and GitHub Actions secrets only; validate and ignore secrets                  |
| Local retries                                             | Reduces a single transient failure during development       | May hide real instability                                    | Investigate repeated failures; use CI retries only for known infrastructure risk          |
| Retaining Allure, HTML, JSON, JUnit, and Cucumber outputs | Supports multiple consumers and formats                     | Larger artifact set and more report maintenance              | Upload only `reports/`, `test-results/`, and `allure-results/`; review retention          |
| Tag-based smoke/regression suites                         | Provides predictable fast and broad execution modes         | Tags can drift or become meaningless                         | Tag smoke scenarios selectively; review suite composition during maintenance              |

Recommended default: optimize for fast, deterministic local feedback and stable CI smoke coverage first. Broaden browser, regression, and environment matrix only when application and infrastructure capacity justify it.

## 25. Execution strategy

### 25.1 Local validation tiers

Run the smallest relevant tier before committing:

```bash
# Static validation
npm run format:check
npm run typecheck
npm run lint

# Fast public smoke suite
npm run ci

# Relevant native suite
npm run test:smoke
npm run test:ui
npm run test:api

# Relevant Cucumber suite
npm run bdd:smoke
npm run bdd:regression
```

Use a focused Playwright or Cucumber invocation while developing:

```bash
npx playwright test tests/ui/example.spec.ts --workers=1
npx playwright test -g "Playwright is configured"
npx cucumber-js tests/bdd/features/api.feature --tags @smoke
```

### 25.2 Suite classification

- `@smoke`: critical, fast, low-dependency behavior that provides a reliable merge gate.
- `@regression`: broader coverage for functional validation and release runs.
- `@template`: examples or placeholders excluded by the default Cucumber configuration.
- Untagged native tests: valid targeted coverage but not automatically part of a smoke/regression suite.

Native smoke/regression behavior is selected from test title tags. Cucumber behavior is selected from feature or scenario tags.

### 25.3 CI execution

The CI workflow on `main`, `develop`, pull requests, scheduled runs, and manual dispatch:

1. Checks out the repository.
2. Uses Node.js 22 and npm dependency caching.
3. Runs `npm ci`.
4. Installs the selected Playwright browser and system dependencies.
5. Runs TypeScript and ESLint validation.
6. Runs smoke, regression, or all suites based on workflow input.
7. Uploads reports and failure evidence even after failure.

Default push, pull request, and scheduled runs use QA, Chromium, and smoke. Manual runs can select QA, staging, or production and Chromium, Firefox, or WebKit.

CI configuration must remain aligned with package scripts. Workflow changes should include corresponding `package.json` scripts and README updates.

## 26. Coding standards

### 26.1 TypeScript and style

- Enable strict TypeScript and use explicit exported types.
- Format with Prettier and enforce lint with ESLint.
- Keep modules small and match existing naming and folder conventions.
- Prefer `async`/`await` and explicit `Promise<T>` return types for asynchronous methods.
- Do not disable strict checks or add broad casts to bypass a type error.

### 26.2 Locators and assertions

- Prefer Playwright roles and labels, for example `getByRole` and `getByLabel`.
- Prefer visible text and stable accessible names for user-facing controls.
- Avoid CSS selectors tied to generated classes or DOM layout.
- Keep assertions close to scenario intent.
- Use `expect` for Playwright assertions and Cucumber step assertions.

### 26.3 Test independence

- Do not depend on test order or shared mutable state.
- Create unique test data and clean up created resources.
- Close browsers, contexts, API request contexts, and files.
- Reuse fixtures and helpers rather than duplicating setup.
- Keep BDD scenario state in `CustomWorld` or hooks.
- Tag smoke and regression behavior intentionally.

### 26.4 Security

- Never commit credentials, tokens, cookies, or private keys.
- Do not log secret values or environment dumps.
- Reference CI secrets using GitHub Actions secret inputs.
- Keep `.env` local and ignored.
- Use production credentials only when the test is deliberately authorized and scoped.

### 26.5 Change expectations

Before opening a pull request:

```bash
npm run format:check
npm run typecheck
npm run lint
npm test
npm run bdd
```

Repository convention also requires the relevant focused suite when `npm test` or `npm run bdd` is expensive or credential-dependent. Report external, network, browser, or credential failures explicitly.

## 27. Maintenance strategy

### 27.1 Routine maintenance

- Review failed tests promptly and distinguish application defects, environment failures, test defects, and infrastructure incidents.
- Remove or repair retries that consistently fail only at one level.
- Review smoke suites quarterly or when critical user journeys change.
- Review BDD tags and remove obsolete `@template` placeholders.
- Remove abandoned test data and generated artifacts from source control.
- Keep Node.js, Playwright, Cucumber, ESLint, Prettier, and GitHub Actions versions updated through validated dependency changes.
- Use `npm ci` for CI and clean checkouts; change `package-lock.json` only through npm dependency operations.

### 27.2 Dependency updates

1. Update dependencies in a focused branch.
2. Run `npm run format:check`, `npm run typecheck`, and `npm run lint`.
3. Run smoke Playwright and Cucumber suites.
4. Run supported browser suites when Playwright or browser behavior changes.
5. Inspect reporter compatibility and generated output paths.
6. Update README, scripts, or CI whenever commands or configuration change.

### 27.3 Browser and environment health

- Keep browser binaries aligned with the Playwright package.
- Test Chromium by default; add Firefox and WebKit when feature or cross-browser requirements justify it.
- Review environment templates for drift.
- Keep shell variables first in local debugging and CI overrides.
- Treat API availability and application availability as separate diagnostics.

### 27.4 Reporting maintenance

- Keep generated reports out of source control and do not edit them manually.
- Use the CI uploaded artifacts for test evidence.
- Review the 14-day artifact retention setting when compliance or debugging requirements change.
- Remove stale Allure, Playwright, or Cucumber output before a clean local run with `npm run clean` when needed.

### 27.5 Framework extension checklist

Before adding a new framework capability:

- Confirm it belongs in `src/core/`, `src/pages/`, `src/api/`, `src/fixtures/`, `src/data/`, or `src/utils/`.
- Add strict TypeScript types.
- Reuse existing configuration and logging patterns.
- Add focused tests or executable examples.
- Add or update npm scripts when it becomes a supported workflow.
- Update CI only after the script is executable locally.
- Document changed setup, environment variables, reports, or maintenance steps in this README.
