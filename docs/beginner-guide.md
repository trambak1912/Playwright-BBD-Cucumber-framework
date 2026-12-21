# Beginner End-to-End Guide

## Step 1: Understand the framework

The repository contains native Playwright tests and Cucumber BDD tests. The QA environment is the default.

## Step 2: Install software

Install Git and Node.js 22+, then verify:

```bash
git --version
node --version
npm --version
```

## Step 3: Fork the repository

Open the original GitHub repository and select **Fork**.

## Step 4: Clone the fork

```bash
git clone https://github.com/<your-user>/PlaywrightCucumber.git
cd PlaywrightCucumber
git remote add upstream https://github.com/trambak1912/PlaywrightCucumber.git
```

## Step 5: Open the project

Open the folder in VS Code:

```bash
code .
```

## Step 6: Install dependencies

```bash
npm ci
npx playwright install --with-deps
```

## Step 7: Configure environment

For local overrides:

```bash
cp .env.example .env
```

Set `BASE_URL` for UI tests and `API_BASE_URL` for API tests. Never add real credentials to a tracked file.

## Step 8: Run the existing suite

```bash
npm run test:smoke
npm run bdd:smoke
```

## Step 9: Understand the flow

Configuration loads from `src/config/environment.ts`, Playwright executes tests, and reports are generated in `reports/` and `test-results/`.

## Step 10: Locate a test

Start with `tests/ui/example.spec.ts` or `tests/api/httpbin.spec.ts`.

## Step 11: Understand dependencies

Review `src/pages/base-page.ts`, `src/api/base-api-client.ts`, `src/data/test-data.ts`, and `playwright.config.ts`.

## Step 12: Update an existing test

For example, change the heading text in `tests/ui/example.spec.ts`, then run:

```bash
npx playwright test tests/ui/example.spec.ts
```

## Step 13: Create a new test

Add a file such as `tests/ui/login.spec.ts` and use Playwright locators. Add `@smoke` or `@regression` to the test title.

## Step 14: Execute the modified test

```bash
npx playwright test tests/ui/login.spec.ts
```

## Step 15: Debug failures

Use `--debug`, headed mode, screenshots, traces, and `test-results/`.

```bash
npx playwright test tests/ui/login.spec.ts --debug
```

## Step 16: Analyze reports

```bash
npm run report:playwright
```

Cucumber reports are in `reports/cucumber/`.

## Step 17: Run regression

```bash
npm run test:regression
npm run bdd:regression
```

## Step 18: Create a feature branch

```bash
git switch -c feature/my-automation-update
```

## Step 19: Validate and commit

```bash
npm run typecheck
npm run lint
npm run format:check
git add <changed-files>
git commit -m "Add automation update"
```

## Step 20: Push

```bash
git push -u origin feature/my-automation-update
```

## Step 21: Create a pull request

Open the fork on GitHub, select **Compare & pull request**, and submit it to `main`.

## Step 22: Observe CI

Open the pull request **Checks** tab and select the CI workflow.

## Step 23: Resolve CI failures

Download artifacts, compare them with local results, fix the code or test data, validate locally, and push the fix.

## Step 24: Complete the pull request

Address review comments, ensure required checks pass, and merge according to repository policy.
