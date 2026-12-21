
# PlaywrightCucumber

### Enterprise BDD Automation Framework

<p align="center">
  <img src="https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript" />
  <img src="https://img.shields.io/badge/Cucumber-BDD-23D96C?logo=cucumber" />
  <img src="https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=githubactions" />
</p>

---

## 📌 Overview

**PlaywrightCucumber** is a reusable enterprise automation
framework built using Playwright, TypeScript and Cucumber.

### ✨ Key Features

- UI and API automation
- BDD using Cucumber and Gherkin
- Page Object Model
- Multiple environment support
- Parallel execution
- Allure and HTML reporting
- GitHub Actions CI/CD

---

## 🏗️ Project Architecture

<details>
<summary><strong>Click to expand folder structure</strong></summary>

```text
PlaywrightCucumber/
├── .github/
│   └── workflows/
├── config/
│   ├── environments/
│   │   ├── qa.env
│   │   ├── staging.env
│   │   └── production.env
│   ├── environment.config.ts
│   └── environment.types.ts
├── src/
│   ├── core/
│   ├── pages/
│   ├── components/
│   ├── api/
│   ├── fixtures/
│   ├── data/
│   └── utils/
├── tests/
│   ├── bdd/
│   ├── ui/
│   └── api/
├── docs/
├── reports/
├── package.json
├── playwright.config.ts
├── cucumber.js
└── README.md
```

</details>

---

## 🚀 Installation

### Prerequisites

- Node.js 22+
- npm
- Git

### Clone Repository

```bash
git clone <your-repository-url>
cd PlaywrightCucumber
```

### Install Dependencies

```bash
npm install
npx playwright install
```

---

## ⚙️ Environment Configuration

| Environment | Configuration File |
|---|---|
| QA | `config/environments/qa.env` |
| Staging | `config/environments/staging.env` |
| Production | `config/environments/production.env` |

### Example Configuration

```dotenv
ENV=qa
BASE_URL=https://your-application.com
API_BASE_URL=https://your-api.com
BROWSER=chromium
HEADLESS=true
TIMEOUT=30000
```

### Execute by Environment

```bash
ENV=qa npm test
ENV=staging npm test
```

---

## 🧪 Test Execution

| Command | Description |
|---|---|
| `npm test` | Run all Playwright tests |
| `npm run test:ui` | Run UI tests |
| `npm run test:api` | Run API tests |
| `npm run bdd` | Run Cucumber tests |
| `npm run bdd:smoke` | Run smoke tests |
| `npm run test:headed` | Run headed tests |
| `npm run typecheck` | TypeScript validation |
| `npm run lint` | Run ESLint |
| `npm run format` | Format source code |

---

## 📊 Reporting

| Report | Location |
|---|---|
| Playwright HTML | `reports/playwright/` |
| Cucumber HTML | `reports/cucumber.html` |
| Cucumber JSON | `reports/cucumber.json` |
| Allure | `allure-report/` |

---

## 🔄 CI/CD

GitHub Actions supports:

- Push triggers
- Pull request validation
- Scheduled regression
- Manual execution
- Test artifact uploads

Workflow:

` .github/workflows/automation.yml `

---

## 🔐 Security

- Never commit credentials.
- Use environment variables.
- Store CI secrets in GitHub Actions.
- Exclude actual environment files from Git.

---

## 🛣️ Roadmap

- [x] Framework architecture
- [x] UI and API foundation
- [x] Environment configuration
- [x] BDD integration
- [x] CI/CD foundation
- [ ] Database integration
- [ ] Accessibility testing
- [ ] Visual regression
- [ ] Docker support
- [ ] Advanced reporting

---

## 🤝 Contribution

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Implement changes.
4. Add tests.
5. Submit a pull request.

---

## 📄 License

MIT License.
