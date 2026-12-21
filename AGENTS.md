# Repository Agent Instructions

## Architecture

- Preserve the Playwright/Cucumber TypeScript structure.
- Runtime configuration belongs in `src/config/environment.ts`.
- Page Objects belong in `src/pages/` and extend `src/pages/base-page.ts`.
- API helpers belong in `src/api/`.
- Static test data belongs in `src/data/`.
- Native tests belong under `tests/ui/` and `tests/api/`.
- Gherkin belongs under `tests/bdd/features/`; step implementations belong under `tests/bdd/step-definitions/`.

## Standards

- Use strict TypeScript and explicit types.
- Use Playwright locators with stable roles, labels, or text.
- Prefer assertions in tests; step definitions should stay thin.
- Keep tests isolated and close resources in fixtures or hooks.
- Never hardcode credentials or secrets.
- Use `@smoke` and `@regression` intentionally.
- Do not edit generated reports or `package-lock.json` manually.
- Preserve existing working behavior; change the smallest relevant surface.

## Validation

After code changes, run:

```bash
npm run format:check
npm run typecheck
npm run lint
npm test
npm run bdd
```

Report external or credential-dependent failures explicitly. CI compatibility is required; workflow commands must exist in `package.json`.
