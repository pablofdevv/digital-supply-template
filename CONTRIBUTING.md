# Contributing

1. `npm install` (this also enables the gitleaks pre-commit hook).
2. Make your change and run `npm run check && npm test && npm run build`.
3. Keep `src/i18n/es.ts` and `src/i18n/en.ts` in sync.
4. Never commit secrets. If gitleaks blocks a commit, remove the value and use `.env` instead.
