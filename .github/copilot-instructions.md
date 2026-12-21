# Copilot Instructions

Follow `AGENTS.md` for repository conventions.

When changing tests:

- Keep Playwright tests independent and deterministic.
- Reuse fixtures, Page Objects, API clients, and test data rather than duplicating setup.
- Use stable locators and `expect` assertions.
- Tag smoke and regression behavior in native test titles or Cucumber features.
- Update documentation and npm scripts when adding a new executable suite.

When changing configuration or CI:

- Use environment variables rather than credentials.
- Keep local commands aligned with `.github/workflows/ci.yml`.
- Update `README.md` for any user-facing command or configuration change.
- Run static checks and relevant test suites before completing.
