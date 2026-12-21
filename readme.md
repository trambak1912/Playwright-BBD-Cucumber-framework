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

## 7. Architecture and execution flow

1. The test command selects a Playwright or Cucumber runner.
2. `src/config/environment.ts` loads `.env`, then environment defaults from `config/environments/<ENV>.env`.
3. Playwright creates an isolated browser/page context.
4. Tests or step definitions perform actions and assertions.
5. Failures record screenshots, traces, or videos according to `playwright.config.ts`.
6. HTML, JUnit, JSON, and Allure reports are generated.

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
