# Environments and release order

**Today** — The replay runs on Node.js with synthetic fixtures. It does not call providers, start containers or require credentials.

**First live integration** — Use Docker Compose for a local PostgreSQL instance and a worker limited to a named, permitted employer. Start with a read-only connector. Record last success, permission basis, pagination completeness, retry delay and source revision before exposing the results to a user.

**Hosted pilot** — Deploy the [selected stack](../docs/stack.md#physical-deployment) behind a single origin. Keep API and worker concurrency limits independent. Use immutable release identifiers. Apply compatible migrations before new workers, run a canary, check queue age and error rates, then route API traffic. Roll back the application image before considering a data migration rollback.

## Operating signals

| Signal | First response |
| --- | --- |
| A feed suddenly returns zero rows | Quarantine the run. Preserve the last complete snapshot. |
| Oldest unclaimed work keeps aging | Inspect rate limits, blocked leases and worker saturation. |
| A provider receipt is ambiguous | Stop automatic retries for that delivery and reconcile the receipt. |
| A private field enters logs | Stop the affected export, restrict access and investigate retention and deletion. |

Production infrastructure and accounts are outside this foundation. The first deployment requires a tested restore path, a per-source access review and an explicit cost budget.
