
# PlaywrightCucumber

## Enterprise Playwright + Cucumber + TypeScript Framework

A reusable, scalable, configuration-driven automation framework
for enterprise UI and API testing.

### Technology Stack

- Playwright
- Cucumber / Gherkin
- TypeScript
- Node.js
- npm
- Allure Reporting
- HTML Reporting
- GitHub Actions

### Architecture

The framework supports two execution approaches:

1. BDD automation using Cucumber and Playwright.
2. Code-first automation using Playwright Test.

Both approaches share reusable framework services.

### Prerequisites

- Node.js 22+
- npm
- Git
- Visual Studio Code (recommended)

### Installation

```bash
git clone <your-repository-url>
cd PlaywrightCucumber

npm install
npx playwright install
```

### Configuration

Copy `.env.example` to `.env`.

Configure:

```dotenv
ENV=qa
BASE_URL=https://your-application-url
API_BASE_URL=https://your-api-url
BROWSER=chromium
HEADLESS=true
```

### Execute Tests

Run all Playwright tests:

```bash
npm test
```

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Run Cucumber tests:

```bash
npm run bdd
```

Run smoke tests:

```bash
npm run bdd:smoke
```

Run regression tests:

```bash
npm run bdd:regression
```

Run the UI template:

```bash
npm run bdd:ui-template
```

Run in headed mode:

```bash
npm run test:headed
```

Validate TypeScript:

```bash
npm run typecheck
```

Run lint:

```bash
npm run lint
```

### Reporting

Playwright HTML:

```bash
npm run report:playwright
```

Allure:

```bash
npm run report:allure
```

Cucumber HTML:

```text
reports/cucumber.html
```

Cucumber JSON:

```text
reports/cucumber.json
```

### Adding a New UI Test

1. Create a Gherkin feature or Playwright spec.
2. Create a Page Object.
3. Add reusable locators and actions.
4. Create step definitions if using BDD.
5. Add test data.
6. Assign appropriate tags.
7. Execute and review the reports.

### Design Principles

- Single responsibility
- Reusability
- Separation of concerns
- Maintainability
- Configuration-driven execution
- Independent test scenarios
- No hardcoded credentials
- Explicit and meaningful assertions

### Important

This repository contains automation infrastructure,
not a demo application.

Configure your own application and API endpoints
before creating application-specific tests.

### Contribution

Contributions are welcome.

Please create a feature branch, add appropriate tests,
validate the changes and submit a pull request.

### License

MIT License.
