# Contributing to LeapCue

[Start with the feed boundary](START_HERE.md) · [Decision rules](docs/policy.md) · [Validation](docs/validation.md)

A useful first report is a fictional opening that should survive ranking but disappears. State which requirement applies, show the minimum profile facts and listing fields and explain the expected reason. Distinguish a collection failure from an identity or ranking error.

## Local checks

Use Node.js 24.12 or newer on the 24.x line. Run from the repository root.

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run check
npm run demo
```

- For an eligibility change, add a failing case in [policy tests](packages/domain/policy.test.mjs) and show the effects on stretch roles and unknown information.
- For ingestion, use [replay tests](evaluation/replay.test.mjs). Preserve distinct issuers, order independence and the official source. Exercise a duplicate and an outage.
- For a contract edit, update the [OpenAPI document](packages/contracts/openapi.json) and [executable checks](apps/api/contract.test.mjs) together.

## Before sharing

Include the changed behavior, test output and any new data retained or sent. Keep fixtures fictional. Remove résumés, job alert messages, access tokens, employer payloads and private links from logs and screenshots. Never use a live account in automated tests. Report a potential data exposure privately to the maintainer without including the affected record in a public issue.

No open-source license has been selected. For now, please use issues for synthetic examples and design feedback. Discuss reuse terms before submitting code.
