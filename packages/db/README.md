# PostgreSQL persistence plan

The [data model](../../docs/architecture.md#logical-storage-contract) is the design baseline. The replay is entirely in memory. Database code will land with the first approved connector.

## First transaction boundaries

| Operation | Writes that must commit together | What to simulate |
| --- | --- | --- |
| Reconcile a posting | Observation, alias decision, material revision and ordered change | An overlapping retry arrives after the lease expires |
| Record Applied | Compare version, store user action, idempotency receipt and outbox row | A stale phone tries to save an applied opening |
| Withdraw consent | Grant version, revocation and cancellation of unsent work | A queued task has an earlier grant version |
| Reserve model budget | Lock the account period and record the maximum charge | Two calls compete for the last available unit |

## Concurrency fixtures for the first migrations

1. Open two connections using different owners. Verify empty results for cross-owner reads and denial on cross-owner writes. Recycle the connections with no account set.
2. Stop a worker after claiming work. Allow a second worker to acquire a newer fence, then restart the first. Only the second can publish a new version.
3. Replay a complete snapshot twice, then a partial empty one. No new alert or false closure should be emitted.
4. Commit two changes in a different order from the time they began. A client paging through the feed must see both at least once.

Run these cases against disposable PostgreSQL 18 instances with the real application role when implementing persistence. A passing policy test does not establish database isolation.
