# Framework Gap Analysis

| Component       | Existing implementation                     | Identified gap                                                        | Improvement                                                          | Priority |
| --------------- | ------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- | -------- |
| Configuration   | Environment `.env` files and runtime loader | Duplicate loaders and placeholder values                              | Single documented loader, blank UI templates, shell-first precedence | Critical |
| Playwright      | Chromium config, HTML/Allure reporters      | Cross-browser switch and JUnit incomplete                             | Dynamic browser project and JUnit output                             | High     |
| Cucumber        | Feature and step structure                  | UI step file had wrong `.sts` extension                               | Renamed to `.ts`; smoke/tag execution kept                           | Critical |
| Native tests    | UI/API Playwright tests                     | API folder contained duplicate UI test                                | Removed duplicate and added clear suite tags                         | High     |
| Scripts         | npm scripts for common suites               | Missing smoke/regression/browser/bdd commands and broken CI reference | Added and synchronized scripts                                       | High     |
| CI/CD           | GitHub Actions workflows                    | Broken nonexistent script and duplicate workflows                     | Single manual/push/PR/scheduled workflow                             | Critical |
| Reports         | Playwright/Cucumber HTML and Allure         | JUnit and artifact path inconsistencies                               | Added JUnit outputs and artifact upload                              | High     |
| README          | Basic overview                              | Not beginner complete                                                 | Replaced with setup, execution, Git, CI, and troubleshooting guide   | High     |
| Instructions    | No repository agent guidance                | AI agents lacked conventions                                          | Added repository and Copilot instructions                            | Medium   |
| Lifecycle guide | Short onboarding only                       | Missing full fork-to-PR workflow                                      | Added beginner guide                                                 | Medium   |
| Secrets         | `.env` and ignored files                    | Risk of tracked environment values                                    | Kept templates, ignored `.env`, documented GitHub secrets            | Critical |
| Test isolation  | Playwright contexts and Cucumber contexts   | Shared browser is isolated with per-scenario contexts                 | Preserved with cleanup hooks                                         | Medium   |
