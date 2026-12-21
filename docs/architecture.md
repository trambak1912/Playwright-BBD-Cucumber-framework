# Architecture

- `src/core`: browser, API, context and lifecycle management.
- `src/pages`: Page Object Model classes.
- `src/components`: reusable UI component objects.
- `src/api`: API endpoints and request helpers.
- `src/fixtures`: shared Playwright fixtures.
- `src/utils`: logging, waits and assertion helpers.
- `src/data`: test data and factories.
- `tests/bdd`: Cucumber features, steps and support code.
- `tests/ui` and `tests/api`: native Playwright tests.

## Runtime flow

`src/config/environment.ts` loads `.env`, determines `ENV`, and fills missing values from `config/environments/<ENV>.env`. Playwright or Cucumber then receives one normalized environment object.

Native tests use Playwright fixtures and isolated browser contexts. Cucumber uses `CustomWorld` and `Before`/`After` hooks to create and close context/API resources per scenario.

Use `src/pages` for UI behavior, `src/api` for API behavior, `src/data` for static data, and `src/utils` for framework helpers.
